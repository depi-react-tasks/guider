// test2.js - colloquial phrases: [language, question, expected topic]
const B = require('./js/bot.js');
const tests = [
 // suggestions / best places
 ['ar','ايه أحسن أماكن مختلفه ممكن أزورها في مصر','suggest'],
 ['ar','فين أحسن مكان اروحه في مصر','suggest'],
 ['ar','ترشحلي مكان حلو','suggest'],
 ['ar','رشحلي اماكن حلوه','suggest'],
 ['ar','ايه اجمل الاماكن السياحيه','suggest'],
 ['ar','عايز اشوف حاجه مختلفه','suggest'],
 ['ar','ايه اشهر اماكن في مصر','suggest'],
 ['ar','اقترح عليا اماكن للزياره','suggest'],
 ['ar','انا رايح مصر اروح فين','suggest'],
 ['ar','ايه الاماكن اللي تستاهل الزياره','suggest'],
 ['ar','اماكن مش معروفه','suggest'],
 ['ar','عايزه حاجه حلوه ازورها','suggest'],
 ['ar','ايه افضل الاماكن السياحيه في مصر؟','suggest'],
 ['en','what are the best places to visit in Egypt','suggest'],
 ['en','top attractions in Egypt','suggest'],
 ['en','where should I go','suggest'],
 ['en','what are some different places to see','suggest'],
 ['en','things to do in Egypt','suggest'],
 ['en','recommend something different','suggest'],
 ['en','any hidden gems?','suggest'],
 // city + places
 ['ar','ايه احسن اماكن في الاقصر','suggest'],
 ['ar','اماكن حلوه في اسوان ازورها','suggest'],
 ['en','best places to see in Luxor','suggest'],
 ['ar','احكيلي عن سيوه','city_siwa'],
 ['ar','الغردقه عاملة ازاي','city_hurghada'],
 ['en','what about Alexandria','city_alexandria'],
 // booking
 ['ar','عايز احجز رحله','how_book'],['ar','ازاي احجز','how_book'],['ar','اعمل حجز ازاي','how_book'],['en','I want to book a tour','how_book'],
 // payment
 ['ar','ادفع ازاي','payment'],['ar','بدفع بالكارت','payment'],['en','can I pay by card','payment'],
 ['ar','الدفع فشل وفلوسي اتخصمت','payment_failed'],
 // cancel
 ['ar','عايز الغي الحجز','cancel'],['ar','عايز فلوسي ترجع','cancel'],['en','I want my money back','cancel'],
 // login
 ['ar','نسيت الباسورد','login'],['ar','مش عارف ادخل على حسابي','login'],['en','cant login to my account','login'],
 // contact
 ['ar','عايز اكلم حد من خدمه العملاء','contact'],['ar','رقم الدعم كام','contact'],['ar','ازاي اتواصل معاكم','contact'],['en','how can I contact you','contact'],
 // complaint start
 ['ar','عايز اقدم شكوى','complaint'],['en','I want to complain','complaint'],
 // best time
 ['ar','امتى احسن وقت اسافر مصر','best_time'],['ar','الجو عامل ايه في الشتا','best_time'],['en','when is the best time to go','best_time'],
 // budget
 ['ar','الرحله هتكلف كام','budget'],['ar','بكام السفر لمصر','budget'],['en','is Egypt expensive','budget'],
 // safety
 ['ar','مصر امنه للسياح','safety'],['ar','انا خايفه اسافر لوحدي','safety'],['en','is it safe to travel alone','safety'],
 // visa
 ['ar','محتاج فيزا لمصر','visa'],['ar','ازاي اطلع تاشيره دخول','visa'],['en','do I need a visa','visa'],
 // transport
 ['ar','هروح الاقصر ازاي','transport'],['ar','ازاي اتنقل بين المدن','transport'],['en','how do I get around','transport'],
 // customs / halal
 ['ar','البس ايه في المساجد','customs'],['ar','فين اكل حلال','halal'],['ar','فيه مكان للصلاه','halal'],['en','is the food halal','halal'],
 // guides
 ['ar','عايز مرشد سياحي','guides'],['en','how do I choose a guide','guides'],
 // emergency
 ['ar','جوازي ضاع','emergency'],['ar','الحقوني','emergency'],['en','I need help urgently','emergency'],
 // off topic
 ['ar','وصفة كيك','fallback'],['en','who won the football match','fallback'],
];
let ok = 0;
for (const [l, q, exp] of tests) {
  const r = B.createBot().ask(q, l);
  let t = r.topic || (r.text.indexOf('GDR') >= 0 ? '?' : '');
  // complaint start has no topic: its first reply asks for the name
  if (exp === 'complaint') t = /full name|اسمكم/.test(r.text) ? 'complaint' : t;
  const pass = t === exp;
  if (pass) ok++;
  console.log((pass ? 'OK   ' : 'FAIL ') + l + ' | ' + q + ' -> ' + t + (pass ? '' : '  (expected ' + exp + ')'));
}
console.log(ok + '/' + tests.length + ' passed');
