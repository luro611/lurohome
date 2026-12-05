(function(){
  var root=document.documentElement;
  function get(k){try{return localStorage.getItem(k)}catch(e){return null}}
  function set(k,v){try{localStorage.setItem(k,v)}catch(e){}}
  function setLang(l,keep){root.dataset.lang=l;root.lang=l;document.querySelectorAll('button[data-lang]').forEach(function(b){b.setAttribute('aria-pressed',String(b.dataset.lang===l))});if(keep)set('lurohome-lang',l)}
  var saved=get('lurohome-lang');
  setLang(saved||((navigator.language||'de').toLowerCase().indexOf('de')===0?'de':'en'));
  document.querySelectorAll('button[data-lang]').forEach(function(b){b.addEventListener('click',function(){setLang(b.dataset.lang,true)})});
  var t=get('lurohome-theme');if(t==='dark'||t==='light')root.dataset.theme=t;
  document.getElementById('theme').addEventListener('click',function(){
    var dark=root.dataset.theme?root.dataset.theme==='dark':matchMedia('(prefers-color-scheme: dark)').matches;
    var n=dark?'light':'dark';root.dataset.theme=n;set('lurohome-theme',n)});
})();

(function(){
  var imgs=[].slice.call(document.querySelectorAll('.shots[data-galerie] .shot img'));
  if(!imgs.length)return;
  var box,big,cap,count,idx=0,opener=null;
  function build(){
    box=document.createElement('div');box.className='lb';box.hidden=true;box.setAttribute('role','dialog');box.setAttribute('aria-modal','true');
    box.innerHTML='<button type="button" class="lb-x" aria-label="Schließen / Close">×</button><button type="button" class="lb-p" aria-label="Zurück / Previous">‹</button><figure><img alt=""><figcaption></figcaption></figure><button type="button" class="lb-n" aria-label="Weiter / Next">›</button><p class="lb-c"></p>';
    document.body.appendChild(box);
    big=box.querySelector('img');cap=box.querySelector('figcaption');count=box.querySelector('.lb-c');
    box.querySelector('.lb-x').addEventListener('click',close);
    box.querySelector('.lb-p').addEventListener('click',function(){go(-1)});
    box.querySelector('.lb-n').addEventListener('click',function(){go(1)});
    box.addEventListener('click',function(e){if(e.target===box||e.target.tagName==='FIGURE')close()});
  }
  function show(i){
    idx=(i+imgs.length)%imgs.length;var im=imgs[idx];
    big.src=im.currentSrc||im.src;big.alt=im.alt;
    var fc=im.parentNode.querySelector('figcaption');cap.innerHTML=fc?fc.innerHTML:'';
    count.textContent=(idx+1)+' / '+imgs.length;
  }
  function go(d){show(idx+d)}
  function open(i){if(!box)build();opener=document.activeElement;show(i);box.hidden=false;document.documentElement.classList.add('lb-open');box.querySelector('.lb-x').focus()}
  function close(){box.hidden=true;document.documentElement.classList.remove('lb-open');if(opener&&opener.focus)opener.focus()}
  imgs.forEach(function(im,i){
    im.tabIndex=0;im.setAttribute('role','button');
    im.addEventListener('click',function(){open(i)});
    im.addEventListener('keydown',function(e){if(e.key==='Enter'||e.key===' '){e.preventDefault();open(i)}});
  });
  document.addEventListener('keydown',function(e){
    if(!box||box.hidden)return;
    if(e.key==='Escape')close();
    else if(e.key==='ArrowLeft')go(-1);
    else if(e.key==='ArrowRight')go(1);
    else if(e.key==='Tab'){var f=[].slice.call(box.querySelectorAll('button'));var a=document.activeElement,k=f.indexOf(a);e.preventDefault();f[(k+(e.shiftKey?-1:1)+f.length)%f.length].focus()}
  });
})();
