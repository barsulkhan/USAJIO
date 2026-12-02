(()=>{'use strict';
const select=document.getElementById('guidance-topic');
const cards=[...document.querySelectorAll('.guidance-card')];
const count=document.getElementById('guidance-count');
const status=document.getElementById('guidance-match-status');
const empty=document.getElementById('guidance-empty');
const reasons={
  all:'Showing all reviewed resources.',
  bills:'Showing sources tagged for bill timing and cash-flow planning.',
  income:'Showing sources tagged for income tracking and cash-flow planning.',
  savings:'Showing sources tagged for savings and unexpected expenses.',
  debt:'Showing sources tagged for debt and credit education.',
  fraud:'No reviewed fraud-specific source is included in this initial catalog.'
};
function render(){
  const topic=select.value;
  let visible=0;
  cards.forEach(card=>{
    const match=topic==='all'||card.dataset.topics.split(/\s+/).includes(topic);
    card.hidden=!match;
    if(match) visible++;
  });
  count.textContent=visible+' '+(visible===1?'resource':'resources');
  status.textContent=reasons[topic]||'Showing reviewed sources.';
  empty.hidden=visible!==0;
  document.getElementById('guidance-results').hidden=visible===0;
}
select.addEventListener('change',render);
render();
})();