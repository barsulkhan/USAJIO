# USAJIO — Resume System (নতুন চ্যাটে কাজ পুনরায় শুরু)

সর্বশেষ হালনাগাদ: 2026-11-30  
Repository: https://github.com/barsulkhan/USAJIO  
Roadmap: https://github.com/barsulkhan/USAJIO/issues/85

## উদ্দেশ্য
ChatGPT-এর chat/session বা usage limit শেষ হলেও USAJIO-র কাজ যেন হারিয়ে না যায়। এই ফাইলটি নতুন চ্যাটে কাজ পুনরায় শুরু করার সংক্ষিপ্ত নির্দেশিকা। প্রকৃত অবস্থা সবসময় GitHub-এর বর্তমান ফাইল, commit, PR এবং Actions থেকে যাচাই করতে হবে; পুরনো কথোপকথনকে source of truth ধরা যাবে না।

## নতুন চ্যাটে এক লাইনের নির্দেশ
নিচের লেখাটি কপি করে নতুন চ্যাটে পাঠালেই হবে:

> USAJIO আগের জায়গা থেকে চালিয়ে যাও। প্রথমে https://github.com/barsulkhan/USAJIO/blob/main/RESUME_SYSTEM.md, CURRENT_PROJECT_STATUS.md, PROJECT_WORK_LOG.md, ADSENSE_READINESS_WORK_PLAN.md এবং Issue #85 পড়ে GitHub-এর বর্তমান অবস্থা যাচাই করো। ইতিমধ্যে Done কাজ পুনরায় কোরো না। পরবর্তী নিরাপদ কাজটি করো, প্রমাণসহ রেকর্ড আপডেট করো, আর Done / In Progress / Pending / Blocked আলাদা করে জানাও।

## নতুন সেশনে বাধ্যতামূলক পড়ার ক্রম
1. এই ফাইল — পুনরায় শুরু করার নিয়ম।
2. CURRENT_PROJECT_STATUS.md — সর্বশেষ handoff ও পরবর্তী অগ্রাধিকার।
3. PROJECT_WORK_LOG.md — append-only কাজের ইতিহাস ও প্রমাণ।
4. ADSENSE_READINESS_WORK_PLAN.md — AdSense readiness-এর পর্যায় ও checklist।
5. Issue #85 — চলমান roadmap, owner সিদ্ধান্ত ও সাম্প্রতিক মন্তব্য।
6. চলমান PR এবং GitHub Actions — বিশেষ করে merge/QA/deployment অবস্থা।

## কাজ শুরু করার আগে যাচাই
- main branch-এর সর্বশেষ commit ও সংশ্লিষ্ট ফাইল পুনরায় fetch করো।
- খোলা PR, তাদের head SHA, review/merge অবস্থা এবং সংশ্লিষ্ট Actions run-এর ফলাফল দেখো।
- কোনো workflow in_progress হলে ফলাফল না আসা পর্যন্ত PASS/FAIL বলবে না।
- CURRENT_PROJECT_STATUS.md-এর সর্বশেষ তারিখ, commit এবং Next step মিলিয়ে নাও।
- Issue #85-এর সাম্প্রতিক owner instruction/decision পড়ো।
- পুরনো indexing, deployment বা analytics status-কে বর্তমান ধরে নিও না; প্রয়োজন হলে নতুন evidence সংগ্রহ করো।

## স্থায়ী রেকর্ড রাখার নিয়ম
প্রতিটি অর্থপূর্ণ কাজের পরে:
- PROJECT_WORK_LOG.md-এ তারিখ, status, files/URLs, কী বদলেছে, validation, commit/PR এবং follow-up যোগ করো। পুরনো entry মুছবে/ওভাররাইট করবে না।
- CURRENT_PROJECT_STATUS.md-এ বর্তমান অবস্থা, খোলা বাধা এবং পরবর্তী এক/দুইটি নির্দিষ্ট কাজ আপডেট করো।
- AdSense readiness সম্পর্কিত কাজ হলে ADSENSE_READINESS_WORK_PLAN.md-এর checklist ও evidence update করো।
- বড় কাজ/owner সিদ্ধান্ত হলে Issue #85-এ সংক্ষিপ্ত মন্তব্য যোগ করো।
- একই ফাইলে update করতে হলে সর্বশেষ SHA নিয়ে sequential update করো; একই path-এ parallel write কোরো না।
- রেকর্ড আপডেটের পরে GitHub থেকে ফাইল পুনরায় fetch করে commit/content যাচাই করো।

## Status-এর অর্থ
- **Done:** পরিবর্তন commit হয়েছে এবং উল্লেখিত validation/evidence দেখা হয়েছে।
- **In Progress:** কাজ শুরু/পরিবর্তন হয়েছে, কিন্তু প্রয়োজনীয় validation বা merge বাকি।
- **Pending:** এখনও শুরু হয়নি বা নির্ধারিত পরবর্তী কাজ।
- **Blocked:** বাহ্যিক অনুমতি, owner input, tool access, credits বা প্রয়োজনীয় প্রমাণ না থাকায় এগোনো যাচ্ছে না।

## নিরাপত্তা ও scope guardrails
- Calculator logic/financial formulas/production behavior বদলানোর আগে scope, authoritative source এবং independent tests যাচাই করো; অনিশ্চিত হলে owner approval চাও।
- Existing URLs, canonical, sitemap এবং calculator behavior অকারণে বদলাবে না।
- PR merge-এর আগে প্রাসঙ্গিক required checks সফল এবং PR head/base যাচাই করো।
- Live deployment, Google indexing, Request Indexing, AdSense approval, legal compliance বা calculator correctness—কোনোটিই প্রমাণ ছাড়া Done বলবে না।
- Credentials, tokens, ব্যক্তিগত তথ্য বা secret কখনও repository-তে লিখবে না।
- Contact email, credentials, reviewers, user metrics বা revenue বানিয়ে লিখবে না।
- AdSense application/review submit করবে না; চূড়ান্ত checklist ও owner approval আবশ্যক।
- Paycheck Calculator-এর scope বর্তমানে federal withholding + employee FICA; state/city/local tax, state disability ও paid-leave payroll program অন্তর্ভুক্ত নয়—এ সীমা স্পষ্ট রাখবে।

## কাজ থেমে গেলে handoff format
সেশন শেষ করার আগে CURRENT_PROJECT_STATUS.md-এ এই পাঁচটি বিষয় রাখো:
1. সর্বশেষ সম্পন্ন কাজ ও commit/PR link
2. চলমান কাজ এবং তার বর্তমান check/run status
3. Pending/Blocked item এবং blocker-এর কারণ
4. পরবর্তী সুনির্দিষ্ট action (কোন file/PR/workflow)
5. কোন দাবি এখনও যাচাই করা হয়নি

## গুরুত্বপূর্ণ লিংক
- Repository: https://github.com/barsulkhan/USAJIO
- Current status: CURRENT_PROJECT_STATUS.md
- Work log: PROJECT_WORK_LOG.md
- AdSense plan: ADSENSE_READINESS_WORK_PLAN.md
- Page inventory: USAJIO_PAGE_INVENTORY.md
- Roadmap Issue #85: https://github.com/barsulkhan/USAJIO/issues/85
