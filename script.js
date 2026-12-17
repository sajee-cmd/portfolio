/* ===== EDIT HERE: paste each YouTube video ID (the 11 characters after youtu.be/) ===== */
const PROJECTS=[
 {id:"",title:"TIMELESS",tag:"Smartwatch advertisement · College project",
  text:"A product film for a smartwatch brand, built around the idea of time. AI-generated visuals were shaped and assembled into a polished, ad-style cut.",tools:["ChatGPT","Google Flow","Premiere Pro"]},
 {id:"",title:"ONE STEP",tag:"Animated short film · College project",
  text:"A short animated story told in a few quiet moments. Visuals were generated with AI and the edit gives them pacing, rhythm and emotion.",tools:["ChatGPT","Google Flow","Premiere Pro"]},
 {id:"K2lH2vwxr5M",title:"CHANNEL INTRO",tag:"YouTube video edit · Personal project",
  text:"The opening for a fun content channel idea, edited entirely on mobile. It shows I can start from scratch and edit anywhere.",tools:["KineMaster"]},
 {id:"",title:"RDR2 TEASER CUT",tag:"Fan-made cinematic teaser · In progress",
  text:"A cinematic fan teaser cut from game footage, edited in Premiere Pro for atmosphere and tension. The RDR2-style typography was created with Gemini.",tools:["Premiere Pro","Gemini"]}
];
const g=document.getElementById('grid');
PROJECTS.forEach((p,i)=>{
 const c=document.createElement('article');c.className='card rv';
 const th=p.id
  ?`<button class="thumb" data-id="${p.id}" aria-label="Play ${p.title}"><img src="https://i.ytimg.com/vi/${p.id}/hqdefault.jpg" alt="" loading="lazy"><span class="play"></span></button>`
  :`<div class="thumb" style="cursor:default;background:radial-gradient(60% 80% at 50% 30%,#0e3b40,#04080a)"><div class="soon">${p.title}<small>Video coming soon</small></div></div>`;
 c.innerHTML=th+`<div class="meta"><h3>${p.title}</h3><div class="tag">${p.tag}</div><p>${p.text}</p><div class="tools">${p.tools.map(t=>`<span>${t}</span>`).join('')}</div></div>`;
 g.appendChild(c);
});
const dlg=document.getElementById('dlg'),fr=document.getElementById('fr');
g.addEventListener('click',e=>{const b=e.target.closest('[data-id]');if(!b)return;
 fr.src=`https://www.youtube-nocookie.com/embed/${b.dataset.id}?autoplay=1&rel=0`;dlg.showModal();});
const close=()=>{dlg.close();fr.src='';};
document.getElementById('x').onclick=close;
dlg.addEventListener('click',e=>{if(e.target===dlg)close();});
dlg.addEventListener('cancel',()=>{fr.src='';});
/* header + reveal */
const hd=document.getElementById('hd');
const tb=document.getElementById('top-btn');
addEventListener('scroll',()=>{hd.classList.toggle('s',scrollY>40);tb.classList.toggle('show',scrollY>600);},{passive:true});
tb.onclick=()=>scrollTo({top:0,behavior:'smooth'});
const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target);}}),{threshold:.12});
document.querySelectorAll('.rv').forEach(el=>io.observe(el));
/* contact form -> opens the visitor's email app */
document.getElementById('f').addEventListener('submit',e=>{e.preventDefault();
 const d=new FormData(e.target);
 location.href='mailto:sjsajeevan2006@gmail.com?subject='+encodeURIComponent('Portfolio enquiry from '+d.get('n'))+'&body='+encodeURIComponent(d.get('m')+'\n\n'+d.get('n')+' ('+d.get('e')+')');});
/* QR contact card (name + email, no phone) */
try{new QRCode(document.getElementById('qr'),{text:'BEGIN:VCARD\nVERSION:3.0\nFN:S J Sajeevan\nN:Sajeevan;S J;;;\nTITLE:Video Editor\nEMAIL:sjsajeevan2006@gmail.com\nURL:https://www.linkedin.com/in/sajeevan-s-j-81959a316\nEND:VCARD',width:170,height:170,colorDark:'#04080a',colorLight:'#ffffff',correctLevel:QRCode.CorrectLevel.M});}
catch(_){document.querySelector('.qr').style.display='none';}
