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
  one('#previewAction').textContent=i?'Listen':'Go live';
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
[3,5,9,14,6,12,18,9,14,7,6,15,12,5,10,17,13,7,12,8,5,3].forEach((v,i)=>{
 const bar=document.createElement('i');bar.style.setProperty('--h',v+'px');
 bar.style.setProperty('--d',-(i*7%19)/10+'s');one('#wave').append(bar);
});
