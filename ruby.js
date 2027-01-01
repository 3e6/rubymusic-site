const one = q=>document.querySelector(q);
const all = q=>Array.from(document.querySelectorAll(q));
const root=document.documentElement;
const copy=all('[data-en]').map(el=>[el,el.textContent,el.dataset.en]);
const tr=english=>{
  root.lang=english?'en':'ar';
  root.dir=english?'ltr':'rtl';
  document.title=english?'Ruby Music • Get Ruby for Windows and Android':'Ruby Music • حمّل روبي لويندوز وأندرويد';
  for(const [el,ar,en] of copy) el.textContent=english?en:ar;
  one('output').textContent='';
  one('#language').lang=english?'ar':'en';
};
try{tr(localStorage.getItem('ruby-language')==='en')}catch{tr(false)}
one('#language').onclick=()=>{
  tr(root.lang==='ar');
  try{localStorage.setItem('ruby-language',root.lang)}catch{}
};
const toggles=all('.toggle button');
toggles.forEach((btn,i)=>btn.onclick=()=>{
  toggles.forEach((b,n)=>b.setAttribute('aria-pressed',String(n===i)));
  all('.steps ol').forEach((l,n)=>l.hidden=n!==i);
});
function expandGuide(){if(location.hash==='#install') one('#install').open=true;}
window.addEventListener('hashchange',expandGuide);
one('#guide').addEventListener('click',()=>one('#install').open=true);
expandGuide();
for (const btn of all('[data-copy]')) btn.onclick=async()=>{
  const hash=document.getElementById(btn.dataset.copy);
  try{
    await navigator.clipboard.writeText(hash.textContent);
    one('output').textContent=root.lang==='en'?'Copied':'تم النسخ';
  }catch{
    const range=document.createRange();
    range.selectNodeContents(hash);
    const sel=getSelection();sel.removeAllRanges();sel.addRange(range);
    one('output').textContent=root.lang==='en'?'Selected. Copy the text manually.':'تم التحديد. انسخ النص يدوياً.';
  }
};
// A theme recolours the page, and the record goes into its sleeve and comes out in the new colour.
const stage=one('#stage'),dots=all('[data-theme]'),bar=one('meta[name=theme-color]');
const pics=k=>({pc:`shots/pc-${k}.webp`,modern:`shots/modern-${k}.webp`,original:`shots/original-${k}.webp`});
const load=src=>{const i=new Image();i.src=src;return i.decode().catch(()=>{})};
const small=matchMedia('(max-width:700px)'),still=matchMedia('(prefers-reduced-motion:reduce)');
let turn=0;
async function wear(k){
  const mine=++turn,p=pics(k);
  dots.forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.theme===k)));
  stage.classList.add('in');
  await Promise.all([load(small.matches?p.modern:p.pc),new Promise(r=>setTimeout(r,still.matches?0:420))]);
  if(mine!==turn) return;
  root.dataset.look=k;
  one('#stage source').srcset=p.modern;one('#sleeve').src=p.pc;
  one('#original').src=p.original;one('#modern').src=p.modern;
  bar.content=getComputedStyle(root).getPropertyValue('--bg').trim();
  stage.classList.remove('in');
}
dots.forEach(b=>b.onclick=()=>wear(b.dataset.theme));
