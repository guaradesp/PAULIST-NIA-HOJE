/* Tema de Ano-Novo: coloca os enfeites na página. O visual está em ano-novo.css. */
(function(){
  var raiz=document.documentElement,capa=document.querySelector(".cover"),P="temas/ano-novo/";
  if(!capa||!window.FESTA)return;
  function el(tag,cls,html){var e=document.createElement(tag);if(cls)e.className=cls;if(html)e.innerHTML=html;return e;}
  function enfeite(e){e.setAttribute("aria-hidden","true");return e;}
  var calma=window.matchMedia("(prefers-reduced-motion: reduce)"),parada=false;
  try{parada=localStorage.getItem("ph-festa-parada")==="1";}catch(e){}
  function mexe(){return !parada&&!calma.matches;}

  /* ano que chega: em dezembro é o próximo, em janeiro é o atual. A virada é a meia-noite de São Paulo (UTC-3). */
  var sp=new Date(Date.now()-3*3600e3),ano=sp.getUTCFullYear()+(sp.getUTCMonth()===11?1:0),virada=Date.UTC(ano,0,1,3);

  var tc=document.querySelector('meta[name="theme-color"]');if(tc)tc.content="#0b1033";
  var ic=document.querySelector('link[rel="icon"]');
  if(ic)ic.href="data:image/svg+xml,"+encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64"><rect width="64" height="64" rx="14" fill="#0b1033"/><text x="26" y="54" font-family="Arial,sans-serif" font-weight="900" font-size="42" text-anchor="middle" fill="#fff">P</text><path d="M48 4v9M48 23v9M34 18h9M53 18h9M38 8l6 6M52 22l6 6M58 8l-6 6M44 22l-6 6" stroke="#f5b83d" stroke-width="4" stroke-linecap="round"/></svg>');

  var cv=enfeite(el("canvas","festa-fogos")),mapa=document.getElementById("map");
  capa.insertBefore(cv,capa.firstChild);
  capa.insertBefore(enfeite(el("div","festa-serpentina")),cv.nextSibling);

  /* contagem regressiva embaixo do nome do site */
  var conta=el("p","festa-conta"),logo=capa.querySelector(".logo");
  logo.parentNode.insertBefore(conta,logo.nextSibling);
  function dois(n){return (n<10?"0":"")+n;}
  function contar(){
    var s=Math.ceil((virada-Date.now())/1000);
    if(s<=0){conta.innerHTML="<small>Chegou!</small><b>Feliz "+ano+", São Paulo</b>";return;}
    var h=Math.floor(s/3600),m=Math.floor(s/60)%60;
    conta.innerHTML="<small>Faltam para "+ano+"</small><b>"+dois(h)+"<i>h</i>"+dois(m)+"<i>min</i>"+dois(s%60)+"<i>s</i></b>";
    setTimeout(contar,1000-Date.now()%1000+5);
  }
  contar();

  if(mapa){
    var cx=el("div","festa-mapa");mapa.parentNode.insertBefore(cx,mapa);cx.appendChild(mapa);
    cx.appendChild(el("div","festa-guara",'<img src="'+P+'guara-festa.webp" width="460" height="442" alt="A Guará de roupa branca e chapéu de festa, comemorando"><b>Feliz '+ano+'!</b>'));
  }
  var painel=document.querySelector("#v-hoje aside .panel");
  if(painel)painel.appendChild(enfeite(el("div","",'<img class="festa-palmas" src="'+P+'guara-palmas.webp" width="400" height="491" alt="">')));
  var pe=document.querySelector("footer"),cena=enfeite(el("div","festa-cena",'<span class="mar"></span><span class="areia"></span><span class="lobo"></span>'));
  pe.parentNode.insertBefore(cena,pe);
  function ritmo(){cena.style.setProperty("--dura",((window.innerWidth+120)/52).toFixed(1)+"s");}
  ritmo();

  /* cidades com notícia viram faíscas: o mapa do site consulta esta função */
  var CORES=["#f5b83d","#ffe9b0","#ff7a6e","#f5b83d","#8cc8ff"],fase=0;
  window.FESTA.ponto=function(i){return {cor:CORES[(i*7)%5],acesa:!mexe()||(i*5+fase)%4!==0};};
  function redesenha(){if(window.PH_MAPA)window.PH_MAPA();}

  /* fogos: riscos de pincel que abrem devagar e somem, sem clarão */
  var x=cv.getContext("2d"),L=0,A=0,F=[],TONS=["#f5b83d","#ff7a6e","#8cc8ff","#fff3d0","#5fdcab"],n=0;
  function novo(px,py,R,t){
    var raios=[],q=12+Math.floor(Math.random()*5);
    for(var i=0;i<q;i++)raios.push([2*Math.PI*i/q+(Math.random()-.5)*.14,(i%2?1:.74)*(.92+Math.random()*.14)]);
    return {x:px,y:py,R:R,t:t||0,c:TONS[n++%TONS.length],r:raios};
  }
  function lugar(t){
    var ceu=A-(L<=560?150:220),lado=n%3; /* mais perto das bordas e do mapa que do texto */
    var px=L<=900?Math.random()*L:lado===0?Math.random()*L*.1:lado===1?L*(.84+Math.random()*.16):L*(.44+Math.random()*.4);
    return novo(px,100+Math.random()*Math.max(60,ceu-140),(L<=560?34:52)+Math.random()*(L<=560?30:54),t);
  }
  function medir(){
    var d=Math.min(window.devicePixelRatio||1,2);L=capa.clientWidth;A=capa.clientHeight;
    cv.width=Math.round(L*d);cv.height=Math.round(A*d);x.setTransform(d,0,0,d,0,0);
    F=[novo(L*.06,A*.52,64,1.1),novo(L*.94,A*.24,84,1.1),novo(L*.72,A*.62,58,1.1)];
  }
  function pintar(){
    x.clearRect(0,0,L,A);x.lineCap="round";
    F.forEach(function(f){
      if(f.t<0)return;
      var a=Math.min(1,f.t/1.1);a=1-Math.pow(1-a,3);
      var some=Math.max(0,(f.t-1.3)/1.5),cai=f.t*f.t*3;
      x.globalAlpha=Math.max(0,.62*(1-some));x.strokeStyle=x.fillStyle=f.c;x.lineWidth=Math.max(1.6,f.R*.042);
      x.beginPath();
      f.r.forEach(function(r){
        var c=Math.cos(r[0]),s=Math.sin(r[0]),R=f.R*r[1]*a;
        [[.24+some*.3,.6],[.72,.84]].forEach(function(k){if(k[0]>=k[1])return;x.moveTo(f.x+c*R*k[0],f.y+s*R*k[0]+cai);x.lineTo(f.x+c*R*k[1],f.y+s*R*k[1]+cai);});
      });
      x.stroke();
      f.r.forEach(function(r){x.beginPath();x.arc(f.x+Math.cos(r[0])*f.R*r[1]*a*.97,f.y+Math.sin(r[0])*f.R*r[1]*a*.97+cai,x.lineWidth*.7,0,7);x.fill();});
    });
  }
  var visivel=true,quadro=0,antes=0,pisca=0,falta=.5;
  function passo(ms){
    quadro=0;var dt=Math.min(.05,(ms-antes)/1000);antes=ms;
    F.forEach(function(f){f.t+=dt;});F=F.filter(function(f){return f.t<2.8;});
    falta-=dt;if(falta<=0){F.push(lugar(0));falta=(L<=560?1.1:.75)+Math.random()*.7;}
    pintar();
    if(ms-pisca>800){pisca=ms;fase=(fase+1)%4;redesenha();}
    ligar();
  }
  function ligar(){if(!quadro&&visivel&&mexe()&&!document.hidden)quadro=requestAnimationFrame(passo);}
  function estado(){
    if(parada)raiz.setAttribute("data-festa-parada","");else raiz.removeAttribute("data-festa-parada");
    bt.textContent=parada?"Ligar os fogos":"Parar os fogos";
    if(!mexe()){if(quadro)cancelAnimationFrame(quadro);quadro=0;medir();pintar();redesenha();}else ligar();
  }
  var bt=el("button","festa-parar");bt.type="button";
  bt.addEventListener("click",function(){parada=!parada;try{localStorage.setItem("ph-festa-parada",parada?"1":"0");}catch(e){}estado();});
  capa.querySelector(".topbar").appendChild(bt);

  medir();estado();redesenha();
  var rt;window.addEventListener("resize",function(){clearTimeout(rt);rt=setTimeout(function(){if(capa.clientWidth!==L||capa.clientHeight!==A){medir();pintar();}ritmo();},150);});
  document.addEventListener("visibilitychange",ligar);
  if(calma.addEventListener)calma.addEventListener("change",estado);
  if("IntersectionObserver" in window){
    new IntersectionObserver(function(e){visivel=e[e.length-1].isIntersecting;ligar();}).observe(capa);
    new IntersectionObserver(function(e){cena.classList.toggle("anda",e[e.length-1].isIntersecting);}).observe(cena);
  }else cena.classList.add("anda");
})();
