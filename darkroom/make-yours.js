/* 設計你的小工具：選項、手機示意畫面和 prompt */
{
const {$,mail,BODYTXT,copy}=window.darkroom;
/* ---- 插畫 ---- */
const frame=(sky,inner,id)=>`<svg viewBox="0 0 200 240" role="img" aria-hidden="true"><defs><linearGradient id="g${id}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${sky[0]}"/><stop offset="1" stop-color="${sky[1]}"/></linearGradient><clipPath id="c${id}"><path d="M0 0h200v240H0z"/></clipPath></defs><g clip-path="url(#c${id})"><path fill="url(#g${id})" d="M0 0h200v240H0z"/>${inner}</g></svg>`;
const ART={
 eye:['#CEB5D4','#f0dfe9',`<ellipse cx="100" cy="226" rx="66" ry="9" fill="#a988b4"/><path d="M93 130h14l9 92q-16 9-32 0z" fill="#4E7AB1"/><path d="M103 130h4l9 92q-5 4-10 5z" fill="#345d91"/><path d="M90 116h20v18H90z" fill="#102B53"/><path d="M30 84Q100 14 170 84 100 150 30 84z" fill="#faf9f5"/><circle cx="100" cy="82" r="30" fill="#50698D"/><path d="M100 52a30 30 0 0 1 0 60 38 38 0 0 0 0-60z" fill="#3a5273"/><circle cx="100" cy="82" r="14" fill="#102B53"/><circle cx="91" cy="73" r="6" fill="#fff"/><path d="M30 84Q100 14 170 84" fill="none" stroke="#102B53" stroke-width="5"/>`],
 cup:['#f3d9d0','#e1cfe5',`<circle cx="146" cy="56" r="25" fill="#e58a72"/><path d="M38 128q20-58 56-38 20 12 8 28-4-18-20-12-10 6 4 22z" fill="#4E7AB1"/><path d="M92 128q8-32 40-26 20 6 26 26z" fill="#7D9FC0"/><path d="M34 126h132q-2 74-50 80H84q-48-6-50-80z" fill="#faf9f5"/><path d="M128 126h38q-2 74-50 80h-10q24-28 22-80z" fill="#ddd3df"/><path d="M164 140q32-2 26 24-6 22-38 18" fill="none" stroke="#faf9f5" stroke-width="9"/><path d="M34 126h132v9H34z" fill="#345d91"/><ellipse cx="100" cy="214" rx="78" ry="9" fill="#b896c0"/>`],
 chairs:['#16305c','#50698D',`<circle cx="100" cy="58" r="26" fill="#f5f3ef"/><path d="M100 32a26 26 0 0 1 0 52 32 32 0 0 0 0-52z" fill="#CEB5D4"/><path d="M0 200q100-24 200 0v40H0z" fill="#b896c0"/><path d="M26 112h9v46h36v9h-4v44h-7v-44H35v48h-9zM174 112h-9v46h-36v9h4v44h7v-44h25v48h9z" fill="#f5f3ef"/><path d="M48 156c-6-56 40-8 52-34 12 26 58-22 52 34" fill="none" stroke="#e58a72" stroke-width="4"/>`],
 mask:['#7D9FC0','#dce6ee',`<path d="M0 206q50-20 100-4t100-2v40H0z" fill="#50698D"/><path d="M52 62q48-30 96 0 8 92-48 138-56-46-48-138z" fill="#faf9f5"/><path d="M100 47q26 0 48 15 8 92-48 138z" fill="#102B53"/><path d="M68 98q12-11 24 0-12 9-24 0z" fill="#102B53"/><circle cx="125" cy="98" r="11" fill="#f2dfa9"/><circle cx="130" cy="94" r="10" fill="#102B53"/><path d="M80 150q20 12 20 0" fill="none" stroke="#b896c0" stroke-width="4"/><g fill="#f5f3ef"><circle cx="116" cy="130" r="2"/><circle cx="133" cy="122" r="2.5"/><circle cx="119" cy="160" r="2"/><circle cx="112" cy="74" r="2"/><circle cx="138" cy="74" r="1.7"/></g>`],
 stair:['#102B53','#7b6aa0',`<circle cx="142" cy="60" r="34" fill="#f2e6cf"/><path d="M142 26a34 34 0 0 1 0 68 44 44 0 0 0 0-68z" fill="#d9c3c9"/><path d="M132 94V68q10-14 20 0v26z" fill="#102B53"/><path d="M0 190h200v50H0z" fill="#4E7AB1"/><path d="M0 190q25-9 50 0t50 0 50 0 50 0v10H0z" fill="#7D9FC0"/><path d="M22 206v-18h22v-19h22v-19h22v-19h22v-19h22V94h22v18h-22v19h-22v19H88v19H66v19H44v18z" fill="#CEB5D4"/>`],
 house:['#dce6ee','#f3d9d0',`<path d="M0 206q100-30 200 0v34H0z" fill="#7D9FC0"/><path d="M78 152l-8 56-14 6h30l6-62zM122 152l8 56 14 6h-30l-6-62z" fill="#e58a72"/><path d="M50 92h100v64H50z" fill="#faf9f5"/><path d="M112 92h38v64h-38z" fill="#ddd3df"/><path d="M40 96l60-52 60 52z" fill="#102B53"/><path d="M62 108h22v22H62zM92 114h18v42H92zM120 108h22v22h-22z" fill="#50698D"/><path d="M62 108h22v22H62z" fill="#f2dfa9"/><path d="M150 40q12-12 20 0 8-12 20 0" fill="none" stroke="#50698D" stroke-width="4"/>`]};
let uid=0;const art=k=>frame(ART[k],ART[k][2],uid++);
/* ---- 小工具 ---- */
const NEED={'睡前靜不下來':'今晚，慢一點','情緒來得太快':'先停在這裡','產後的日子':'也照顧你自己','關係裡的焦慮':'等回覆的時候','想更認識自己':'今天的顯影'};
const TOOL={心情顯影:'今天是什麼顏色？',呼吸練習:'跟著月亮呼吸',一句話日記:'只寫一句就好',安撫卡:'難受時翻開',每週回顧:'看看這週的變化'};
const STY={超現實夢境:['#171d45','#f5f3ef','#2b3168','stair','超現實、像夢境，深藍與淡紫，有月亮、門和海'],安靜極簡:['#f5f3ef','#102B53','#e6e1d5','mask','安靜極簡，米白底、深藍字、大量留白'],手繪溫暖:['#f6dfd5','#4a2436','#fff6f0','house','溫暖手繪感，柔和的桃色與奶油色']};
const TIME=['2 分鐘','5 分鐘','10 分鐘'];
let S={need:'睡前靜不下來',tool:['心情顯影','呼吸練習','安撫卡'],style:'超現實夢境',time:'5 分鐘'};
const chips=(id,opts,key)=>{$(id).innerHTML=opts.map((o,i)=>`<button type="button" id="${id}${i}" data-v="${o}" aria-pressed="${Array.isArray(S[key])?S[key].includes(o):S[key]==o}">${o}</button>`).join('');
 $(id).onclick=e=>{const b=e.target.closest('button');if(!b)return;const v=b.dataset.v;if(Array.isArray(S[key])){S[key]=S[key].includes(v)?S[key].filter(x=>x!=v):[...S[key],v];if(!S[key].length)S[key]=[v]}else S[key]=v;draw()}};
const prompt=()=>`請幫我做一個手機上用的單頁互動小工具（artifact），介面用繁體中文。

我想照顧的事：${S.need}
每天使用時間：大約 ${S.time}
要有的功能：
${S.tool.map(t=>`- ${t}：${TOOL[t]}`).join('\n')}
視覺風格：${STY[S.style][4]}

請遵守：
- 一次只顯示一個步驟，按鈕夠大，單手就能用。
- 語氣溫柔、具體，不說教，也不用打卡天數給我壓力。
- 不要診斷我，不要解讀我「有什麼問題」，也不要假裝是治療師。
- 不要問我的真實姓名、病歷或別人的隱私。清楚告訴我紀錄存在哪裡，並給我一個刪除全部紀錄的按鈕。
- 每一頁都能找到「我現在需要幫忙」：加拿大與美國 988，台灣 1925，有立即危險打當地緊急電話。

開始之前，先問我最多三個問題，再做第一版。`;
function phone(el,need,tools,style){const y=STY[style];el.style.cssText=`--pb:${y[0]};--pt:${y[1]};--pc:${y[2]}`;
 el.innerHTML=art(y[3]).replace('0 0 200 240','0 20 200 150')+`<h4>${NEED[need]}</h4><p>今天，${S.time}就好</p>`+tools.map(t=>`<div class="t">${t}<small>${TOOL[t]}</small></div>`).join('')}
function draw(){
 chips('mNeed',Object.keys(NEED),'need');chips('mTool',Object.keys(TOOL),'tool');chips('mStyle',Object.keys(STY),'style');chips('mTime',TIME,'time');
 phone($('phoneB'),S.need,S.tool,S.style);$('prompt').value=prompt();
 $('mailMake').href=mail('想一起做我的小工具｜預約 15 分鐘免費通話',BODYTXT+`\n我選的方向：${S.need}、${S.tool.join('、')}、${S.style}\n`);
}
const keep=f=>e=>{const id=document.activeElement?.id;f(e);if(id&&$(id))$(id).focus({preventScroll:true})};
const _draw=draw;draw=keep(_draw);
$('copyP').onclick=e=>copy(e.target,$('prompt').value,()=>$('prompt').select());
draw();
}
