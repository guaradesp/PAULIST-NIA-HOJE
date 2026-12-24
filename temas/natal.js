/* Tema de Natal: coloca os enfeites na página. O visual está em natal.css. */
(function(){
  var raiz=document.documentElement,capa=document.querySelector(".cover"),P="temas/natal/";
  if(!capa||!window.FESTA)return;
  function el(tag,cls,html){var e=document.createElement(tag);if(cls)e.className=cls;if(html)e.innerHTML=html;return e;}
  function enfeite(e){e.setAttribute("aria-hidden","true");return e;}
  var calma=window.matchMedia("(prefers-reduced-motion: reduce)"),parada=false;
  try{parada=localStorage.getItem("ph-festa-parada")==="1";}catch(e){}
  function mexe(){return !parada&&!calma.matches;}

  /* cor da barra do celular e ícone da aba com gorro */
  var tc=document.querySelector('meta[name="theme-color"]');if(tc)tc.content="#0f3b2c";
  var ic=document.querySelector('link[rel="icon"]');
  if(ic)ic.href="data:image/svg+xml,"+encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64"><rect width="64" height="64" rx="14" fill="#0f3b2c"/><text x="30" y="56" font-family="Arial,sans-serif" font-weight="900" font-size="42" text-anchor="middle" fill="#fff">P</text><path d="M12 24C16 8 32 2 44 8c7 4 9 10 9 16l-9-7-4 7z" fill="#cf2230"/><rect x="9" y="21" width="35" height="8" rx="4" fill="#fff"/><circle cx="53" cy="26" r="5.5" fill="#fff"/></svg>');

  /* luzinhas e neve da capa */
  var cv=enfeite(el("canvas","festa-neve"));
  capa.insertBefore(cv,capa.firstChild);
  capa.insertBefore(enfeite(el("div","festa-luzes","<i></i><i></i>")),cv.nextSibling);
  var mapa=document.getElementById("map");

  /* Guará no canto vazio do mapa */
  if(mapa){
    var cx=el("div","festa-mapa");mapa.parentNode.insertBefore(cx,mapa);cx.appendChild(mapa);
    cx.appendChild(el("div","festa-guara",'<img src="'+P+'guara-acena.webp" width="440" height="474" alt="A Guará de gorro de Natal, acenando"><b>Feliz Natal!</b>'));
  }
  /* Guará com pipoca em cima do painel de vídeos */
  var painel=document.querySelector("#v-hoje aside .panel");
  if(painel)painel.appendChild(enfeite(el("div","",'<img class="festa-pipoca" src="'+P+'guara-pipoca.webp" width="360" height="445" alt="">')));
  /* cena do rodapé */
  var pe=document.querySelector("footer"),cena=enfeite(el("div","festa-cena",
    '<img class="arv" style="left:3%" src="'+P+'araucaria-1.svg" alt=""><img class="arv meio" style="left:46%;height:128px" src="'+P+'araucaria-2.svg" alt=""><img class="arv" style="right:4%" src="'+P+'araucaria-2.svg" alt=""><span class="lobo"></span>'));
  pe.parentNode.insertBefore(cena,pe);
  function ritmo(){cena.style.setProperty("--dura",((window.innerWidth+120)/52).toFixed(1)+"s");}
  ritmo();

  /* cidades com notícia viram pisca-pisca: o mapa do site consulta esta função */
  var CORES=["#ff5a68","#ffc93f","#46d98a","#74bcff"],fase=0;
  window.FESTA.ponto=function(i){return {cor:CORES[(i*7)%4],acesa:!mexe()||(i*5+fase)%4!==0};};
  function redesenha(){if(window.PH_MAPA)window.PH_MAPA();}

  /* neve: flocos pequenos redondos e alguns de seis pontas, riscados à mão */
  var x=cv.getContext("2d"),L=0,A=0,F=[];
  function medir(){
    var d=Math.min(window.devicePixelRatio||1,2);L=capa.clientWidth;A=capa.clientHeight;
    cv.width=Math.round(L*d);cv.height=Math.round(A*d);x.setTransform(d,0,0,d,0,0);
    var n=Math.round(Math.min(90,L*A/11000));F=[];
    for(var i=0;i<n;i++){var g=i%6===0;F.push({x:Math.random()*L,y:Math.random()*A,r:g?4+Math.random()*3:1.2+Math.random()*1.8,g:g,v:g?16+Math.random()*12:22+Math.random()*26,f:Math.random()*6.3,t:Math.random()*.9});}
  }
  function pintar(t){
    x.clearRect(0,0,L,A);x.strokeStyle=x.fillStyle="#fff";x.lineCap="round";x.lineWidth=1.3;
    F.forEach(function(p){
      var px=p.x+Math.sin(t*.7+p.f)*12;x.globalAlpha=p.g?.6:.75;
      if(!p.g){x.beginPath();x.arc(px,p.y,p.r,0,7);x.fill();return;}
      x.beginPath();for(var k=0;k<6;k++){var a=p.t+t*.15+k*Math.PI/3,r=p.r*(k%2?1:1.18),c=Math.cos(a),s=Math.sin(a);
        x.moveTo(px,p.y);x.lineTo(px+c*r,p.y+s*r);
        [-.7,.7].forEach(function(b){x.moveTo(px+c*r*.6,p.y+s*r*.6);x.lineTo(px+c*r*.6+Math.cos(a+b)*r*.4,p.y+s*r*.6+Math.sin(a+b)*r*.4);});}
      x.stroke();
    });
  }
  var visivel=true,quadro=0,antes=0,pisca=0;
  function passo(ms){
    quadro=0;var dt=Math.min(.05,(ms-antes)/1000);antes=ms;
    F.forEach(function(p){p.y+=p.v*dt;if(p.y>A+8){p.y=-8;p.x=Math.random()*L;}});
    pintar(ms/1000);
    if(ms-pisca>800){pisca=ms;fase=(fase+1)%4;redesenha();}
    ligar();
  }
  function ligar(){if(!quadro&&visivel&&mexe()&&!document.hidden)quadro=requestAnimationFrame(passo);}
  function estado(){
    if(parada)raiz.setAttribute("data-festa-parada","");else raiz.removeAttribute("data-festa-parada");
    bt.textContent=parada?"Ligar a neve":"Parar a neve";
    if(!mexe()){if(quadro)cancelAnimationFrame(quadro);quadro=0;pintar(0);redesenha();}else ligar();
  }
  var bt=el("button","festa-parar");bt.type="button";
  bt.addEventListener("click",function(){parada=!parada;try{localStorage.setItem("ph-festa-parada",parada?"1":"0");}catch(e){}estado();});
  capa.querySelector(".topbar").appendChild(bt);

  medir();estado();redesenha();
  var rt;window.addEventListener("resize",function(){clearTimeout(rt);rt=setTimeout(function(){if(capa.clientWidth!==L||capa.clientHeight!==A){medir();pintar(0);}ritmo();},150);});
  document.addEventListener("visibilitychange",ligar);
  if(calma.addEventListener)calma.addEventListener("change",estado);
  if("IntersectionObserver" in window){
    new IntersectionObserver(function(e){visivel=e[e.length-1].isIntersecting;ligar();}).observe(capa);
    new IntersectionObserver(function(e){cena.classList.toggle("anda",e[e.length-1].isIntersecting);}).observe(cena);
  }else cena.classList.add("anda");
})();
