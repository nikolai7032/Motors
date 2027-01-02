(function(){
 const q=document.getElementById('q'),box=document.getElementById('found');
 if(!q||!box)return;
 q.placeholder='Поиск по всем материалам и словарю';
 q.setAttribute('aria-label',q.placeholder);
 let data=null,loading=false,rub=-1,timer=0;
 const norm=s=>s.toLowerCase().replace(/ё/g,'е').replace(/\s+/g,' ');
 const el=(tag,cls,text)=>{const n=document.createElement(tag);if(cls)n.className=cls;if(text!==undefined)n.textContent=text;return n};
 function load(){
  if(data||loading)return;loading=true;
  const s=document.createElement('script');s.src='Search/Search_Index_Fix006.js';
  s.onload=()=>{data=window.siteIndex;for(const i of data.items){i.all=norm(i.h+' | '+i.x+' | '+i.t);i.nh=norm(i.h);i.nx=norm(i.x)}run()};
  s.onerror=()=>{loading=false;box.textContent='Поисковый указатель не загружен.'};
  document.head.append(s);
 }
 function mark(node,text,words){
  const low=text.toLowerCase().replace(/ё/g,'е');let pos=0;
  while(pos<text.length){
   let at=-1,len=0;
   for(const w of words){const k=low.indexOf(w,pos);if(k>=0&&(at<0||k<at)){at=k;len=w.length}}
   if(at<0)break;
   node.append(text.slice(pos,at),el('mark','',text.slice(at,at+len)));pos=at+len;
  }
  node.append(text.slice(pos));
 }
 function snippet(i,words){
  const x=i.x.replace(/\s+/g,' ');
  let at=-1;for(const w of words){const k=i.nx.indexOf(w);if(k>=0){at=k;break}}
  const from=Math.max(0,at-60);
  return (from?'…':'')+x.slice(from,from+190)+(x.length>from+190?'…':'');
 }
 function run(){
  const phrase=norm(q.value).trim();
  box.replaceChildren();
  if(phrase.length<2){box.hidden=true;return}
  box.hidden=false;
  if(!data){box.textContent='Загрузка указателя…';load();return}
  let words=[phrase],found=data.items.filter(i=>i.all.includes(phrase)),apart=false;
  if(!found.length&&phrase.includes(' ')){words=phrase.split(' ');found=data.items.filter(i=>words.every(w=>i.all.includes(w)));apart=found.length>0}
  const rank=i=>(i.nh===phrase?100:0)+(i.t==='Словарь'&&i.nh.includes(phrase)?50:0)+words.filter(w=>i.nh.includes(w)).length*10;
  found.sort((a,b)=>rank(b)-rank(a));
  box.append(el('h2','','Найдено в материалах: '+found.length));
  if(apart)box.append(el('p','','Словосочетание целиком не встречается. Показаны места, где есть все слова.'));
  if(!found.length)return;
  if(rub>=0&&!found.some(i=>i.r===rub))rub=-1;
  const bar=el('div','chips');
  const chip=(n,label)=>{const b=el('button','',label);b.type='button';b.setAttribute('aria-pressed',String(rub===n));b.onclick=()=>{rub=n;run()};bar.append(b)};
  chip(-1,'Все рубрики');
  data.rubrics.forEach((name,n)=>{const c=found.filter(i=>i.r===n).length;if(c)chip(n,name+' · '+c)});
  box.append(bar);
  data.rubrics.forEach((name,n)=>{
   if(rub>=0&&rub!==n)return;
   const list=found.filter(i=>i.r===n);if(!list.length)return;
   box.append(el('h3','',name+' · '+list.length));
   for(const i of list){
    const a=el('a','hit');a.href=i.u;
    const h=el('b');mark(h,i.h,words);
    const p=el('span');mark(p,snippet(i,words),words);
    a.append(h,el('small','',i.t),p);box.append(a);
   }
  });
 }
 q.addEventListener('input',()=>{clearTimeout(timer);timer=setTimeout(run,200)});
 q.addEventListener('focus',load);
})();
