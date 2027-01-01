
{
const {$,mail,BODYTXT,copy}=window.darkroom;

const frame=(sky,inner,id)=>`<svg viewBox="0 0 200 240" role="img" aria-hidden="true"><defs><linearGradient id="g${id}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${sky[0]}"/><stop offset="1" stop-color="${sky[1]}"/></linearGradient><clipPath id="c${id}"><path d="M0 0h200v240H0z"/></clipPath></defs><g clip-path="url(#c${id})"><path fill="url(#g${id})" d="M0 0h200v240H0z"/>${inner}</g></svg>`;
const ART={
 eye:['#CEB5D4','#f0dfe9',`<ellipse cx="100" cy="226" rx="66" ry="9" fill="#a988b4"/><path d="M93 130h14l9 92q-16 9-32 0z" fill="#4E7AB1"/><path d="M103 130h4l9 92q-5 4-10 5z" fill="#345d91"/><path d="M90 116h20v18H90z" fill="#102B53"/><path d="M30 84Q100 14 170 84 100 150 30 84z" fill="#faf9f5"/><circle cx="100" cy="82" r="30" fill="#50698D"/><path d="M100 52a30 30 0 0 1 0 60 38 38 0 0 0 0-60z" fill="#3a5273"/><circle cx="100" cy="82" r="14" fill="#102B53"/><circle cx="91" cy="73" r="6" fill="#fff"/><path d="M30 84Q100 14 170 84" fill="none" stroke="#102B53" stroke-width="5"/>`],
 cup:['#f3d9d0','#e1cfe5',`<circle cx="146" cy="56" r="25" fill="#e58a72"/><path d="M38 128q20-58 56-38 20 12 8 28-4-18-20-12-10 6 4 22z" fill="#4E7AB1"/><path d="M92 128q8-32 40-26 20 6 26 26z" fill="#7D9FC0"/><path d="M34 126h132q-2 74-50 80H84q-48-6-50-80z" fill="#faf9f5"/><path d="M128 126h38q-2 74-50 80h-10q24-28 22-80z" fill="#ddd3df"/><path d="M164 140q32-2 26 24-6 22-38 18" fill="none" stroke="#faf9f5" stroke-width="9"/><path d="M34 126h132v9H34z" fill="#345d91"/><ellipse cx="100" cy="214" rx="78" ry="9" fill="#b896c0"/>`],
 chairs:['#16305c','#50698D',`<circle cx="100" cy="58" r="26" fill="#f5f3ef"/><path d="M100 32a26 26 0 0 1 0 52 32 32 0 0 0 0-52z" fill="#CEB5D4"/><path d="M0 200q100-24 200 0v40H0z" fill="#b896c0"/><path d="M26 112h9v46h36v9h-4v44h-7v-44H35v48h-9zM174 112h-9v46h-36v9h4v44h7v-44h25v48h9z" fill="#f5f3ef"/><path d="M48 156c-6-56 40-8 52-34 12 26 58-22 52 34" fill="none" stroke="#e58a72" stroke-width="4"/>`],
 mask:['#7D9FC0','#dce6ee',`<path d="M0 206q50-20 100-4t100-2v40H0z" fill="#50698D"/><path d="M52 62q48-30 96 0 8 92-48 138-56-46-48-138z" fill="#faf9f5"/><path d="M100 47q26 0 48 15 8 92-48 138z" fill="#102B53"/><path d="M68 98q12-11 24 0-12 9-24 0z" fill="#102B53"/><circle cx="125" cy="98" r="11" fill="#f2dfa9"/><circle cx="130" cy="94" r="10" fill="#102B53"/><path d="M80 150q20 12 20 0" fill="none" stroke="#b896c0" stroke-width="4"/><g fill="#f5f3ef"><circle cx="116" cy="130" r="2"/><circle cx="133" cy="122" r="2.5"/><circle cx="119" cy="160" r="2"/><circle cx="112" cy="74" r="2"/><circle cx="138" cy="74" r="1.7"/></g>`],
 stair:['#102B53','#7b6aa0',`<circle cx="142" cy="60" r="34" fill="#f2e6cf"/><path d="M142 26a34 34 0 0 1 0 68 44 44 0 0 0 0-68z" fill="#d9c3c9"/><path d="M132 94V68q10-14 20 0v26z" fill="#102B53"/><path d="M0 190h200v50H0z" fill="#4E7AB1"/><path d="M0 190q25-9 50 0t50 0 50 0 50 0v10H0z" fill="#7D9FC0"/><path d="M22 206v-18h22v-19h22v-19h22v-19h22v-19h22V94h22v18h-22v19h-22v19H88v19H66v19H44v18z" fill="#CEB5D4"/>`],
 house:['#dce6ee','#f3d9d0',`<path d="M0 206q100-30 200 0v34H0z" fill="#7D9FC0"/><path d="M78 152l-8 56-14 6h30l6-62zM122 152l8 56 14 6h-30l-6-62z" fill="#e58a72"/><path d="M50 92h100v64H50z" fill="#faf9f5"/><path d="M112 92h38v64h-38z" fill="#ddd3df"/><path d="M40 96l60-52 60 52z" fill="#102B53"/><path d="M62 108h22v22H62zM92 114h18v42H92zM120 108h22v22h-22z" fill="#50698D"/><path d="M62 108h22v22H62z" fill="#f2dfa9"/><path d="M150 40q12-12 20 0 8-12 20 0" fill="none" stroke="#50698D" stroke-width="4"/>`]};
let uid=0;const art=k=>frame(ART[k],ART[k][2],uid++);

const NEED={'Can’t settle at night':'Slower tonight','Feelings come too fast':'Stop here first','Life after the baby':'Look after you, too','Anxiety in relationships':'While you wait for a reply','Knowing myself better':'Today, developing'};
const TOOL={'Mood print':'What color is today?','Breathing':'Breathe with the moon','One-line diary':'Just one sentence','Comfort card':'Open when it’s hard','Weekly look back':'See what changed this week'};
const STY={'Surreal dream':['#171d45','#f5f3ef','#2b3168','stair','surreal and dreamlike, deep blue and pale purple, with a moon, a door and the sea'],'Quiet and minimal':['#f5f3ef','#102B53','#e6e1d5','mask','quiet and minimal, off-white background, deep blue text, plenty of empty space'],'Warm and hand-drawn':['#f6dfd5','#4a2436','#fff6f0','house','warm and hand-drawn, soft peach and cream']};
const TIME=['2 minutes','5 minutes','10 minutes'];
let S={need:'Can’t settle at night',tool:['Mood print','Breathing','Comfort card'],style:'Surreal dream',time:'5 minutes'};
const chips=(id,opts,key)=>{$(id).innerHTML=opts.map((o,i)=>`<button type="button" id="${id}${i}" data-v="${o}" aria-pressed="${Array.isArray(S[key])?S[key].includes(o):S[key]==o}">${o}</button>`).join('');
 $(id).onclick=e=>{const b=e.target.closest('button');if(!b)return;const v=b.dataset.v;if(Array.isArray(S[key])){S[key]=S[key].includes(v)?S[key].filter(x=>x!=v):[...S[key],v];if(!S[key].length)S[key]=[v]}else S[key]=v;draw()}};
const prompt=()=>`Please make me a single-page interactive tool (an artifact) for my phone, in English.

What I want to look after: ${S.need}
Time each day: about ${S.time}
What it should have:
${S.tool.map(t=>`- ${t}: ${TOOL[t]}`).join('\n')}
Visual style: ${STY[S.style][4]}

Please follow these rules:
- Show one step at a time, with buttons big enough to use with one hand.
- Use a gentle, specific tone. Don’t lecture me, and don’t pressure me with streaks.
- Don’t diagnose me, don’t interpret what is “wrong” with me, and don’t pretend to be a therapist.
- Don’t ask for my real name, medical records or anything private about other people. Tell me clearly where my entries are stored, and give me a button that deletes everything.
- Every page needs an “I need help now” link: 988 in Canada and the US, 1925 in Taiwan, and the local emergency number if there is immediate danger.

Before you start, ask me up to three questions. Then make the first version.`;
function phone(el,need,tools,style){const y=STY[style];el.style.cssText=`--pb:${y[0]};--pt:${y[1]};--pc:${y[2]}`;
 el.innerHTML=art(y[3]).replace('0 0 200 240','0 20 200 150')+`<h4>${NEED[need]}</h4><p>${S.time} is enough today</p>`+tools.map(t=>`<div class="t">${t}<small>${TOOL[t]}</small></div>`).join('')}
function draw(){
 chips('mNeed',Object.keys(NEED),'need');chips('mTool',Object.keys(TOOL),'tool');chips('mStyle',Object.keys(STY),'style');chips('mTime',TIME,'time');
 phone($('phoneB'),S.need,S.tool,S.style);$('prompt').value=prompt();
 $('mailMake').href=mail('Making my own tool together: free 15-minute call',BODYTXT+`\nWhat I chose: ${S.need}, ${S.tool.join(', ')}, ${S.style}\n`);
}
const keep=f=>e=>{const id=document.activeElement?.id;f(e);if(id&&$(id))$(id).focus({preventScroll:true})};
const _draw=draw;draw=keep(_draw);
$('copyP').onclick=e=>copy(e.target,$('prompt').value,()=>$('prompt').select());
draw();
}
