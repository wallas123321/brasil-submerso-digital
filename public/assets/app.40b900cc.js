(function(){"use strict";
var B=document.body,d=document,q=function(s,r){return(r||d).querySelector(s)},qa=function(s,r){return[].slice.call((r||d).querySelectorAll(s))};
var calmo=matchMedia("(prefers-reduced-motion: reduce)").matches,demo=B.dataset.demo==="1";
/* ---------- origem da visita (UTM) ---------- */
var CH=["utm_source","utm_medium","utm_campaign","utm_content","utm_term","src","sck","gclid","fbclid"],origem={};
try{origem=JSON.parse(sessionStorage.getItem("bs-origem")||"{}")}catch(e){}
var P=new URLSearchParams(location.search),nova={};CH.forEach(function(k){var v=P.get(k);if(v)nova[k]=v.slice(0,150)});
if(Object.keys(nova).length){origem=nova;try{sessionStorage.setItem("bs-origem",JSON.stringify(nova))}catch(e){}}
if(!demo)qa("[data-checkout]").forEach(function(a){try{var u=new URL(a.href);Object.keys(origem).forEach(function(k){u.searchParams.set(k,origem[k])});var o=B.dataset.origem;if(o&&!origem[o]&&origem.utm_source)u.searchParams.set(o,[origem.utm_source,origem.utm_medium,origem.utm_campaign,origem.utm_content].filter(Boolean).join("|"));a.href=u.href}catch(e){}});
/* ---------- medição: só com código configurado e consentimento ---------- */
var GA=B.dataset.ga,PX=B.dataset.px,ligado=false,item=[{item_id:"brasil-submerso-v1",item_name:B.dataset.nome,price:+B.dataset.preco,quantity:1}];
function ev(n,p){p=p||{};d.dispatchEvent(new CustomEvent("bs:evento",{detail:{nome:n,dados:p}}));if(!ligado)return;
 if(GA)window.gtag("event",n,p);
 if(PX){var m={view_item:"ViewContent",checkout_click:"InitiateCheckout"}[n];if(m)window.fbq("track",m,{content_name:B.dataset.nome,value:+B.dataset.preco,currency:"BRL"});else window.fbq("trackCustom",n,p)}}
function js(u){var s=d.createElement("script");s.async=true;s.src=u;d.head.appendChild(s)}
function ligar(){if(ligado)return;ligado=true;
 if(GA){window.dataLayer=window.dataLayer||[];window.gtag=function(){window.dataLayer.push(arguments)};window.gtag("js",new Date());window.gtag("config",GA);js("https://www.googletagmanager.com/gtag/js?id="+encodeURIComponent(GA))}
 if(PX){var f=window.fbq=function(){f.callMethod?f.callMethod.apply(f,arguments):f.queue.push(arguments)};window._fbq=f;f.push=f;f.loaded=true;f.version="2.0";f.queue=[];js("https://connect.facebook.net/en_US/fbevents.js");f("init",PX);f("track","PageView")}
 ver()}
function ver(){ev("view_item",{currency:"BRL",value:+B.dataset.preco,items:item})}
var cx=q("#consent");
if(cx){var c=null;try{c=localStorage.getItem("bs-consent")}catch(e){}if(c==="sim")ligar();else if(!c){cx.hidden=false;B.classList.add("com-consent")}
 cx.addEventListener("click",function(e){var b=e.target.closest("[data-consent]");if(!b)return;try{localStorage.setItem("bs-consent",b.dataset.consent)}catch(x){}cx.hidden=true;B.classList.remove("com-consent");if(b.dataset.consent==="sim")ligar()})}
if(!ligado)ver();
/* ---------- compra ---------- */
qa("[data-checkout]").forEach(function(a){a.addEventListener("click",function(e){ev("checkout_click",{posicao:a.dataset.checkout,currency:"BRL",value:+B.dataset.preco,demonstracao:demo});if(demo){e.preventDefault();q("#aviso-demo").showModal()}})});
qa("dialog").forEach(function(m){m.addEventListener("click",function(e){if(e.target===m||e.target.closest("[data-fecha]"))m.close()})});
/* ---------- rolagem ---------- */
var f50=false,f90=false,tk=false;addEventListener("scroll",function(){if(tk)return;tk=true;requestAnimationFrame(function(){tk=false;var r=(scrollY+innerHeight)/d.documentElement.scrollHeight;if(!f50&&r>=.5){f50=true;ev("scroll_50")}if(!f90&&r>=.9){f90=true;ev("scroll_90")}})},{passive:true});
/* ---------- barra do celular ---------- */
var barra=q("#barra"),est={t:true,o:false,f:false};
function mostra(){var v=!est.t&&!est.o&&!est.f;barra.hidden=!v;B.classList.toggle("com-barra",v)}
[["#compra-topo","t"],["#oferta","o"],[".final","f"]].forEach(function(x){new IntersectionObserver(function(l){var i=l[l.length-1];est[x[1]]=i.isIntersecting||(x[1]==="t"&&i.boundingClientRect.top>0);mostra()},x[1]==="t"?{}:{rootMargin:"0px 0px -18% 0px"}).observe(q(x[0]))});
/* ---------- antes e depois ---------- */
var usado={};
qa(".quadro").forEach(function(k){var r=q("input",k),on=false,ln=q(".linha",k);
 function pos(v){v=Math.max(0,Math.min(100,v));r.value=v;k.style.setProperty("--p",v+"%");if(!usado[k.dataset.comp]){usado[k.dataset.comp]=1;ev("before_after_interaction",{comparacao:k.dataset.comp})}}
 function mv(e){var b=k.getBoundingClientRect();pos((e.clientX-b.left)/b.width*100)}
 k.addEventListener("pointerdown",function(e){if(e.button)return;on=true;k.setPointerCapture(e.pointerId);mv(e);e.preventDefault();r.focus({preventScroll:true})});
 k.addEventListener("pointermove",function(e){if(on)mv(e)});["pointerup","pointercancel"].forEach(function(n){k.addEventListener(n,function(){on=false})});
 r.addEventListener("input",function(){pos(+r.value)})});
var abas=qa("[role=tab]");abas.forEach(function(a,i){function ir(){abas.forEach(function(b,j){b.setAttribute("aria-selected",i===j);b.tabIndex=i===j?0:-1;q("#comp-"+j).hidden=i!==j})}
 a.addEventListener("click",ir);a.addEventListener("keydown",function(e){if(e.key==="ArrowRight"||e.key==="ArrowLeft"){var o=abas[1-i];o.click();o.focus()}})});
/* ---------- mapa ---------- */
function dest(n){qa(".ponto").forEach(function(p){p.dataset.dest===n?p.setAttribute("aria-current","true"):p.removeAttribute("aria-current")});qa("[data-previa]").forEach(function(p){p.hidden=p.dataset.previa!==n})}
qa(".ponto").forEach(function(p){p.addEventListener("click",function(){dest(p.dataset.dest)})});
if(matchMedia("(min-width:1000px)").matches){var ob=new IntersectionObserver(function(l){l.forEach(function(i){if(i.isIntersecting)dest(i.target.dataset.cap)})},{rootMargin:"-45% 0px -45% 0px"});qa("[data-cap]").forEach(function(a){ob.observe(a)})}
/* ---------- folheador ---------- */
var fs=qa(".folha"),mi=qa("[data-ir]"),lei=q(".leitor"),palco=q(".palco"),at=0,aberto=false;
function carrega(i){var f=fs[i];if(!f)return;var t=q("template",f);if(t){f.appendChild(t.content.cloneNode(true));t.remove()}}
function abriu(){if(!aberto){aberto=true;ev("preview_open")}}
function pinta(){fs.forEach(function(f,i){f.style.transform=i<at?"rotateY(-125deg)":"";f.classList.toggle("virada",i<at);f.inert=i!==at;f.classList.toggle("longe",i>at+1)});
 mi.forEach(function(b,i){if(i===at){b.setAttribute("aria-current","true");var c=b.parentNode;c.scrollTo({left:b.offsetLeft-c.clientWidth/2+b.offsetWidth/2,behavior:calmo?"auto":"smooth"})}else b.removeAttribute("aria-current")});
 var m=mi[at].dataset;q("#pag-num").textContent="Página "+m.p+" de 50";q("#pag-nome").textContent=m.t;
 qa("[data-vira]").forEach(function(b){var n=at+ +b.dataset.vira;b.disabled=n<0||n>=fs.length})}
function ir(n){n=Math.max(0,Math.min(fs.length-1,n));for(var i=n-1;i<=n+1;i++)carrega(i);if(n===at){pinta();return}abriu();at=n;pinta();ev("preview_page_view",{pagina:+mi[at].dataset.p})}
qa("[data-vira]").forEach(function(b){b.addEventListener("click",function(){ir(at+ +b.dataset.vira)})});
mi.forEach(function(b){b.addEventListener("click",function(){ir(+b.dataset.ir)})});
lei.addEventListener("keydown",function(e){if(e.key==="ArrowRight"){ir(at+1);e.preventDefault()}if(e.key==="ArrowLeft"){ir(at-1);e.preventDefault()}});
var x0=null,alvo,dx=0;palco.addEventListener("dragstart",function(e){e.preventDefault()});
palco.addEventListener("pointerdown",function(e){if(e.button)return;x0=e.clientX;dx=0;alvo=null;carrega(at+1);palco.setPointerCapture(e.pointerId)});
palco.addEventListener("pointermove",function(e){if(x0===null)return;dx=e.clientX-x0;if(Math.abs(dx)<6)return;var L=palco.clientWidth;
 if(dx<0&&at<fs.length-1){alvo=fs[at];alvo.classList.add("solta");alvo.style.transform="rotateY("+Math.max(-125,dx/L*125)+"deg)"}
 else if(dx>0&&at>0){alvo=fs[at-1];alvo.classList.add("solta");alvo.classList.remove("virada");alvo.style.transform="rotateY("+Math.min(0,-125+dx/L*125)+"deg)"}});
function solta(e){if(x0===null)return;x0=null;fs.forEach(function(f){f.classList.remove("solta")});var L=palco.clientWidth;
 if(e.type==="pointerup"&&Math.abs(dx)<6){amplia(at);return}
 if(dx<-L*.18)ir(at+1);else if(dx>L*.18)ir(at-1);else pinta()}
palco.addEventListener("pointerup",solta);palco.addEventListener("pointercancel",solta);
/* ---------- visor ampliado (páginas e mockups) ---------- */
var V=q("#visor"),im=q("#visor-img"),ar=q(".visor-area"),pe=q(".visor-pe"),z=1,pg=-1;
function tam(){var w=+im.dataset.w,h=+im.dataset.h,b=Math.min(ar.clientWidth/w,ar.clientHeight/h);var cx=(ar.scrollLeft+ar.clientWidth/2)/(ar.scrollWidth||1),cy=(ar.scrollTop+ar.clientHeight/2)/(ar.scrollHeight||1);im.style.width=w*b*z+"px";im.style.height=h*b*z+"px";ar.scrollLeft=cx*ar.scrollWidth-ar.clientWidth/2;ar.scrollTop=cy*ar.scrollHeight-ar.clientHeight/2;ar.classList.toggle("perto",z>1);q('[data-z="-1"]').disabled=z<=1;q('[data-z="1"]').disabled=z>=3}
function abre(src,w,h,alt){im.src=src;im.alt=alt;im.dataset.w=w;im.dataset.h=h;q("#visor-nome").textContent=alt;z=1;if(!V.open)V.showModal();tam()}
function amplia(i){pg=i;abriu();var m=mi[i],g=q("img",m),p=("0"+m.dataset.p).slice(-2);pe.hidden=false;abre("assets/img/pag-"+p+"-1000.webp",g.getAttribute("width"),g.getAttribute("height"),"Página "+m.dataset.p+" de 50: "+m.dataset.t);qa("[data-pula]").forEach(function(b){var n=i+ +b.dataset.pula;b.disabled=n<0||n>=fs.length})}
q("#tela-cheia").addEventListener("click",function(){amplia(at)});
qa("[data-pula]").forEach(function(b){b.addEventListener("click",function(){ir(pg+ +b.dataset.pula);amplia(at)})});
qa("[data-ampliar]").forEach(function(b){b.addEventListener("click",function(){pg=-1;pe.hidden=true;abre("assets/img/"+b.dataset.ampliar+"-1800.webp",b.dataset.w,b.dataset.h,b.dataset.alt)})});
qa("[data-z]").forEach(function(b){b.addEventListener("click",function(){z=Math.max(1,Math.min(3,z+ +b.dataset.z*.5));tam()})});
ar.addEventListener("dblclick",function(){z=z>1?1:2;tam()});addEventListener("resize",function(){if(V.open)tam()});
V.addEventListener("keydown",function(e){if(pg<0||z>1)return;if(e.key==="ArrowRight"&&pg<fs.length-1){ir(pg+1);amplia(at)}if(e.key==="ArrowLeft"&&pg>0){ir(pg-1);amplia(at)}});
var ps=null;ar.addEventListener("pointerdown",function(e){if(e.pointerType==="mouse"&&z>1){ps=[e.clientX,e.clientY,ar.scrollLeft,ar.scrollTop];ar.setPointerCapture(e.pointerId);e.preventDefault()}});
ar.addEventListener("pointermove",function(e){if(ps){ar.scrollLeft=ps[2]-(e.clientX-ps[0]);ar.scrollTop=ps[3]-(e.clientY-ps[1])}});["pointerup","pointercancel"].forEach(function(n){ar.addEventListener(n,function(){ps=null})});
pinta();B.classList.add("js");
})();
