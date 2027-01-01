/* 顯影室：選單、預約信和複製信箱 */
{
const EN=document.documentElement.lang==='en';
try{localStorage.setItem('site-lang',EN?'en':'zh')}catch{}
const $=i=>document.getElementById(i);
const MAIL='starstephy56@gmail.com',mail=(s,b)=>`mailto:${MAIL}?subject=${encodeURIComponent(s)}&body=${encodeURIComponent(b)}`;
const BODYTXT=EN?'Hi Stephy,\n\nI would like to book a free 15-minute call.\n\nMy name:\nThe city I am in:\nTwo or three times that work for me:\nLanguage I would like to use (English / Mandarin):\nWhat I would like to talk about (one line is enough):\n':'你好 Stephy，\n\n我想預約 15 分鐘免費通話。\n\n我的名字：\n我所在的城市：\n方便的時間（兩三個）：\n想用的語言（中文／English）：\n想聊的方向（一句話就好）：\n';
const copy=(b,t,fb)=>navigator.clipboard.writeText(t).then(()=>{const o=b.textContent;b.textContent=EN?'Copied':'已複製';setTimeout(()=>b.textContent=o,1600)}).catch(fb||(()=>{}));
$('mailBook').href=mail(EN?'Booking a free 15-minute call':'預約 15 分鐘免費通話',BODYTXT);
$('copyA').onclick=e=>copy(e.target,MAIL);
$('menuBtn').onclick=()=>{const o=$('mobileMenu').classList.toggle('open');$('menuBtn').classList.toggle('open',o);$('menuBtn').setAttribute('aria-expanded',o)};
// newest 每日導讀: read only the end of the file, where the latest day is
if($('dayNow'))fetch('/book/data/reviews.json',{headers:{Range:'bytes=-40000'}}).then(r=>r.text()).then(t=>{const m=[...t.matchAll(/"day":\s*(\d+),\s*"start":\s*\d+,\s*"end":\s*\d+,\s*"date":\s*"[^"]*",\s*"theme":\s*"([^"\\]+)"/g)].pop();if(m)$('dayNow').textContent=EN?`Day ${m[1]}: ${m[2]} (in Chinese)`:`第 ${m[1]} 天：${m[2]}`}).catch(()=>{});
window.darkroom={$,mail,BODYTXT,copy};
}
