const B=require('./js/bot.js');
const tests=[
['en','hello'],['en','What is Guider?'],['en','How can I book a tour?'],['en','my payment failed and money was deducted'],
['en','how do I cancel and get a refund'],['en','I forgot my password'],['en','Is Egypt safe for tourists?'],['en','best time to visit Egypt'],
['en','Do I need a visa?'],['en','how much does a trip cost'],['en','how to get from Cairo to Luxor'],['en','what should I wear'],
['en','is there halal food'],['en','tell me about Luxor'],['en','suggest other places near Aswan'],['en','where should I go besides the pyramids'],
['en','I want to talk to someone'],['en','emergency'],['en','I lost my passport'],['en','banana smoothie recipe'],['en','Siwa'],
['ar','مرحبا'],['ar','ما هي منصة جايدر؟'],['ar','كيف أحجز رحلة؟'],['ar','فشلت عملية الدفع'],['ar','عايز ألغي الحجز'],['ar','نسيت كلمة المرور'],
['ar','هل مصر آمنة؟'],['ar','أفضل وقت للزيارة'],['ar','محتاج تأشيرة؟'],['ar','كام تكلفة الرحلة'],['ar','ازاي أروح الأقصر من القاهرة'],
['ar','ماذا ألبس'],['ar','فين الأكل الحلال'],['ar','معلومات عن أسوان'],['ar','اقترح أماكن أخرى قريبة من القاهرة'],['ar','اكلم حد من الدعم'],
['ar','طوارئ'],['ar','وصفة كيك']];
for(const [l,q] of tests){const b=B.createBot();const r=b.ask(q,l);console.log(l,'|',q,'=>',r.text.slice(0,70).replace(/\n/g,' '))}
// complaint flow
const b=B.createBot();
for(const m of ['I want to file a complaint','Ahmed Ali','not an email','ahmed@test.com','The guide did not show up, booking GDR-123']){const r=b.ask(m,'en');console.log('C>',m,'=>',r.text.slice(0,90))}
const b2=B.createBot();
for(const m of ['شكوى','مريم محمد','m@test.com','الحجز اتلغى']){const r=b2.ask(m,'ar');console.log('C>',m,'=>',r.text.slice(0,70))}
