(function(){
 const l=document.createElement('link');l.rel='icon';l.type='image/x-icon';
 l.href='data:image/x-icon;base64,AAABAAEAEBAAAAAAIACWAQAAFgAAAIlQTkcNChoKAAAADUlIRFIAAAAQAAAAEAgGAAAAH/P/YQAAAV1JREFUeF7FU7uKAjEUPZPMjKjT2CiW04iPxsI/sLKxtPFD/A4/QfAXZESwEGsFezFg44Iig4XFzFzvcmO1yBbLFHvg5nWTk5OTBMgJh5mdnBz5IAqCPBRC8PV6vSyHUupXLpkj+efzifl8jl6vhzAMAf4jttstA+B6vc7L5ZJd6cRxLESoVCo/FGRZZscd5+2z67rY7/e2vV6v0Wq13grO5zOvVis2xvDhcODr9fqhK8syjqKIa7Uat9ttfjweTEQMKQSj0YiVUlae1po7nQ4PBgM7PhwO7SLJSUynU7smTVMWBbRYLMj3fapWqzQej6nb7ZLWmgB8RLlcptlsJrtSkiQkHqjNZoN+v49ms4nJZILb7Ybj8YjT6YT7/Y4kSRAEAYwxSNMUpVLJ+uB5Hpw4js1ut4MYeblc5Eg2CoWCNU1qrTV837dmynXKRo1GA8Vi0b4DL89Dyo3//0zfQlUNLi817m4AAAAASUVORK5CYII=';
 document.head.appendChild(l);
})();
(function(){
 const root=document.documentElement;
 const homeThemes=document.querySelector('.themes');
 const sheet=document.createElement('style');
 sheet.textContent=`:root{--bg:#f4fafd;--panel:#ffffff;--line:#cfe3ee;--text:#183040;--muted:#5f7583;--accent:#006fae;--soft:#e2f4fb;--head:linear-gradient(180deg,#005b8f,#00476f);--headtext:#ffffff;--shadow:0 6px 20px rgba(0,91,143,.10)}
:root[data-theme="dark"]{--bg:#0f1115;--panel:#161920;--line:#2a2f3a;--text:#e8eaef;--muted:#9aa3b2;--accent:#5aa9e6;--soft:#1d212a;--head:#161920;--headtext:#ffffff;--shadow:none}

`;
 if(!homeThemes)sheet.textContent+=`
 :root{--nav:var(--head);--ink:var(--text);--blue:var(--accent);--white:var(--panel)}
 body{background:var(--bg);color:var(--text)}
 section,article,dialog,.panel,.card,.stat,.tablebox,.comparewrap,.dialogbody,.dialoghead,.dialogfoot,.editorarea,.field,table,td,main>div{background:var(--panel);color:var(--text);border-color:var(--line)}
 header,nav{background:var(--head);color:var(--headtext)}
 header h1,header small,header a,nav a{color:var(--headtext)}
 a,h1,h2,h3,summary{color:var(--accent)}
 p,small,.muted,label,article small{color:var(--text)}
 header p,header small,header a,nav a{color:var(--headtext)}
 input,textarea,select,button,.btn,.action{background:var(--panel);color:var(--text);border-color:var(--line)}
 button.primary,.btn.primary,.action,.site-theme[aria-pressed=true]{background:var(--accent);color:var(--bg)}
 button:hover,.btn:hover,.action:hover{background:var(--soft);color:var(--text)}
 th,thead,tbody tr:nth-child(even),tr:hover,code{background:var(--soft);color:var(--text);border-color:var(--line)}
 th,td{border-color:var(--line)}
 footer{background:#00476f;color:var(--headtext)}
 :root[data-theme="dark"] footer{background:var(--panel)}
 footer a,footer a:hover{color:inherit;text-decoration:underline}
 :root[data-theme="dark"] a:hover{color:var(--text)}
 .field label{color:var(--text)}
 .code{background:var(--soft);color:var(--text)}
 :root[data-theme="dark"] .success{color:#8fdfb1}
 :root[data-theme="dark"] .error,:root[data-theme="dark"] .danger,:root[data-theme="dark"] #passwordError{color:#ffb1ac}
 :root[data-theme="dark"] #clearEd:disabled{opacity:1;color:var(--muted)}
 :root[data-theme="dark"] #accessDialog{color:var(--text)}
 :root[data-theme="dark"] th,
 :root[data-theme="dark"] .comparetable thead th,
 :root[data-theme="dark"] .comparetable tbody th{background:var(--soft);color:var(--text)}
 :root[data-theme="dark"] article.scheme{background:#fff;color:#183040}
 :root[data-theme="dark"] article.scheme h3,
 :root[data-theme="dark"] article.scheme p,
 :root[data-theme="dark"] article.scheme small,
 :root[data-theme="dark"] article.scheme a{color:#183040}
 .site-theme{font-size:13px;border:1px solid var(--line);border-radius:8px;padding:7px 12px;width:auto;cursor:pointer}
 #site-bar{display:flex;justify-content:center;align-items:center;gap:10px;flex-wrap:wrap;background:var(--panel);color:var(--text);padding:10px 12px;border-bottom:1px solid var(--line)}
 #site-note{clear:both;margin:24px auto 0;padding:14px 16px;border-top:1px solid var(--line);background:var(--panel);color:var(--text);font:13px/1.5 system-ui,sans-serif;text-align:center}
 #site-bar a,#site-note a{color:var(--accent)}
 @media print{#site-bar{display:none}}
 `;
 document.head.append(sheet);
 const bar=homeThemes||document.createElement('div');
 if(!homeThemes){
  bar.id='site-bar';
 bar.innerHTML='<a href="../index.html">На главную</a><button type="button" class="site-theme" data-t="light">Светлая</button><button type="button" class="site-theme" data-t="dark">Тёмная</button>';
 const note=document.createElement('div');note.id='site-note';
 note.innerHTML='<a href="../index.html">На главную</a><br>Некоммерческий сайт. Не преследует целей получения прибыли или иных доходов. Сделан для сообщества hand made.<br>Права на паспорта, фотографии, чертежи и CAD-модели принадлежат их изготовителям и авторам.';
 document.getElementById('site-bar')?.remove();document.getElementById('site-note')?.remove();
 document.body.prepend(bar);document.body.append(note);
 }
 function apply(t){root.dataset.theme=t;for(const b of bar.querySelectorAll('button'))b.setAttribute('aria-pressed',String(b.dataset.t===t))}
 let current='light';try{if(localStorage.getItem('theme')==='dark')current='dark'}catch(e){}
 apply(current);
 for(const b of bar.querySelectorAll('button'))b.onclick=()=>{apply(b.dataset.t);try{localStorage.setItem('theme',b.dataset.t)}catch(e){}};
})();