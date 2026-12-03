(function(root,factory){
  const api=factory();
  if(typeof module!=="undefined"&&module.exports) module.exports=api;
  if(root) root.USAJIOCashflowCollision=api;
})(typeof globalThis!=="undefined"?globalThis:this,function(){
  'use strict';
  const DAY_MS=86400000;
  const roundCents=value=>Math.round((value+Number.EPSILON)*100)/100;
  const toCents=value=>Math.round((Number(value)+Number.EPSILON)*100);
  const fromCents=value=>value/100;
  const parseDate=value=>{
    if(typeof value!=="string"||!/^\d{4}-\d{2}-\d{2}$/.test(value)) throw new Error("Use a valid YYYY-MM-DD calendar date.");
    const [year,month,day]=value.split("-").map(Number);
    const date=new Date(Date.UTC(year,month-1,day));
    if(date.getUTCFullYear()!==year||date.getUTCMonth()!==month-1||date.getUTCDate()!==day) throw new Error("Enter a real calendar date.");
    return date;
  };
  const isoDate=date=>[date.getUTCFullYear(),String(date.getUTCMonth()+1).padStart(2,"0"),String(date.getUTCDate()).padStart(2,"0")].join("-");
  const addDays=(date,days)=>{const result=new Date(date);result.setUTCDate(result.getUTCDate()+days);return result;};
  const addMonthClamped=(date,anchorDay)=>{
    const first=new Date(Date.UTC(date.getUTCFullYear(),date.getUTCMonth()+1,1));
    const last=new Date(Date.UTC(first.getUTCFullYear(),first.getUTCMonth()+1,0)).getUTCDate();
    return new Date(Date.UTC(first.getUTCFullYear(),first.getUTCMonth(),Math.min(anchorDay,last)));
  };
  const normalizeItem=(item,index,startDate,endDate)=>{
    if(!item||typeof item!=="object") throw new Error("Scheduled item "+(index+1)+" is invalid.");
    const name=String(item.name||"").trim();
    if(!name||name.length>80) throw new Error("Scheduled item "+(index+1)+" needs a name of 1–80 characters.");
    if(!["income","expense"].includes(item.type)) throw new Error(name+": choose income or expense.");
    const amount=Number(item.amount);
    if(!Number.isFinite(amount)||amount<=0) throw new Error(name+": amount must be greater than zero.");
    const amountCents=toCents(amount);
    if(amountCents<1) throw new Error(name+": amount must be at least one cent.");
    const nextDate=parseDate(item.nextDate);
    if(nextDate<startDate) throw new Error(name+": next date must be on or after the forecast start.");
    const frequency=item.frequency||"once";
    if(!["once","daily","weekly","biweekly","monthly"].includes(frequency)) throw new Error(name+": recurrence frequency is not supported.");
    const flexibility=item.flexibility||"fixed";
    if(!["fixed","adjustable"].includes(flexibility)) throw new Error(name+": flexibility must be fixed or adjustable.");
    return {id:String(item.id||"item-"+(index+1)),name,type:item.type,amountCents,nextDate,frequency,flexibility};
  };
  const expandItems=(items,startDate,endDate)=>{
    const byDate=new Map();
    items.forEach(item=>{
      let date=new Date(item.nextDate),guard=0;
      while(date<=endDate&&guard++<=400){
        if(date>=startDate){
          const key=isoDate(date);
          if(!byDate.has(key)) byDate.set(key,[]);
          byDate.get(key).push({id:item.id,name:item.name,type:item.type,amount:fromCents(item.amountCents),flexibility:item.flexibility});
        }
        if(item.frequency==="once") break;
        if(item.frequency==="daily") date=addDays(date,1);
        else if(item.frequency==="weekly") date=addDays(date,7);
        else if(item.frequency==="biweekly") date=addDays(date,14);
        else date=addMonthClamped(date,item.nextDate.getUTCDate());
      }
    });
    return byDate;
  };
  const createDailyForecast=input=>{
    if(!input||typeof input!=="object") throw new Error("Forecast inputs are required.");
    const startDate=parseDate(input.startDate);
    const horizonDays=Number(input.horizonDays===undefined?30:input.horizonDays);
    if(!Number.isInteger(horizonDays)||horizonDays<1||horizonDays>90) throw new Error("Forecast horizon must be 1–90 days.");
    const startingBalance=Number(input.startingBalance);
    const reserveBuffer=Number(input.reserveBuffer);
    if(!Number.isFinite(startingBalance)) throw new Error("Enter a valid starting balance.");
    if(!Number.isFinite(reserveBuffer)||reserveBuffer<0) throw new Error("Reserve buffer must be zero or greater.");
    const startCents=toCents(startingBalance),bufferCents=toCents(reserveBuffer);
    const endDate=addDays(startDate,horizonDays-1);
    const rawItems=input.items===undefined?[]:input.items;
    if(!Array.isArray(rawItems)) throw new Error("Scheduled items must be a list.");
    const items=rawItems.map((item,index)=>normalizeItem(item,index,startDate,endDate));
    const byDate=expandItems(items,startDate,endDate);
    let balanceCents=startCents,lowestCents=startCents,lowestDate=isoDate(startDate),negativeDays=0,bufferBreachDays=0,firstBreachDate=null;
    const days=[];
    for(let offset=0;offset<horizonDays;offset++){
      const date=addDays(startDate,offset),key=isoDate(date),events=byDate.get(key)||[];
      const inflowCents=events.filter(x=>x.type==="income").reduce((sum,x)=>sum+toCents(x.amount),0);
      const outflowCents=events.filter(x=>x.type==="expense").reduce((sum,x)=>sum+toCents(x.amount),0);
      const openingCents=balanceCents;
      balanceCents=openingCents+inflowCents-outflowCents;
      if(balanceCents<lowestCents){lowestCents=balanceCents;lowestDate=key;}
      const belowBuffer=balanceCents<bufferCents;
      if(belowBuffer){bufferBreachDays++;if(firstBreachDate===null)firstBreachDate=key;}
      if(balanceCents<0)negativeDays++;
      days.push({date:key,openingBalance:fromCents(openingCents),income:fromCents(inflowCents),expenses:fromCents(outflowCents),closingBalance:fromCents(balanceCents),reserveGap:fromCents(Math.max(0,bufferCents-balanceCents)),belowBuffer,negative:balanceCents<0,events});
    }
    const pressureWindows=[];
    let current=null;
    for(const day of days){
      if(day.belowBuffer){
        if(!current) current={startDate:day.date,endDate:day.date,lowestBalance:day.closingBalance,lowestDate:day.date,days:0,totalIncome:0,totalExpenses:0,collisionDates:[]};
        current.endDate=day.date;current.days++;current.totalIncome=roundCents(current.totalIncome+day.income);current.totalExpenses=roundCents(current.totalExpenses+day.expenses);
        if(day.closingBalance<current.lowestBalance){current.lowestBalance=day.closingBalance;current.lowestDate=day.date;}
        if(day.expenses>0) current.collisionDates.push(day.date);
      }else if(current){pressureWindows.push(current);current=null;}
    }
    if(current) pressureWindows.push(current);
    pressureWindows.forEach(window=>{
      const recovery=days.find(day=>day.date>window.endDate&&day.closingBalance>=reserveBuffer);
      window.recoveryDate=recovery?recovery.date:null;
      window.daysToRecovery=recovery?Math.round((parseDate(recovery.date)-parseDate(window.startDate))/DAY_MS):null;
      window.collisionDates=[...new Set(window.collisionDates)];
    });
    const collisionDates=pressureWindows.flatMap(window=>window.collisionDates.map(date=>({date,windowStart:window.startDate,windowEnd:window.endDate,events:(byDate.get(date)||[]).filter(x=>x.type==="expense")})));
    const recovery=firstBreachDate?pressureWindows.find(x=>x.startDate===firstBreachDate)?.recoveryDate:null;
    return {
      startDate:isoDate(startDate),endDate:isoDate(endDate),horizonDays,
      summary:{startingBalance:fromCents(startCents),endingBalance:fromCents(balanceCents),lowestBalance:fromCents(lowestCents),lowestDate,negativeDays,bufferBreachDays,firstBreachDate,recoveryDate:recovery},
      days,pressureWindows,collisionDates
    };
  };
  const simulateAdjustableExpenses=(input,scenario={})=>{
    const reduction=Number(scenario.reductionPercent||0),delay=Number(scenario.delayDays||0);
    if(!Number.isFinite(reduction)||reduction<0||reduction>100) throw new Error("Flexible expense reduction must be 0–100 percent.");
    if(!Number.isInteger(delay)||delay<0||delay>7) throw new Error("Flexible expense delay must be 0–7 days.");
    const items=(input.items||[]).map(item=>{
      if(item.type!=="expense"||item.flexibility!=="adjustable") return {...item};
      const amount=Number(item.amount);
      return {...item,amount:roundCents(amount*(1-reduction/100)),nextDate:delay?isoDate(addDays(parseDate(item.nextDate),delay)):item.nextDate};
    }).filter(item=>Number(item.amount)>0);
    return createDailyForecast({...input,items});
  };
  return {createDailyForecast,simulateAdjustableExpenses,parseDate,isoDate,addDays,addMonthClamped};
});
