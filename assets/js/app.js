(function(){
  "use strict";
  var reduce=matchMedia("(prefers-reduced-motion: reduce)").matches;
  var $=function(s,c){return (c||document).querySelector(s)};
  var $$=function(s,c){return Array.prototype.slice.call((c||document).querySelectorAll(s))};

  /* появление блоков */
  var els=$$(".r");
  if(reduce||!("IntersectionObserver" in window)){els.forEach(function(e){e.classList.add("in")})}
  else{
    var io=new IntersectionObserver(function(en){en.forEach(function(x){if(x.isIntersecting){x.target.classList.add("in");io.unobserve(x.target)}})},{threshold:.12,rootMargin:"0px 0px -8% 0px"});
    els.forEach(function(e){io.observe(e)});
  }

  /* мобильное меню */
  var bur=$(".bur"),mnav=$(".mnav");
  if(bur&&mnav){bur.addEventListener("click",function(){mnav.classList.toggle("open")});
    $$("a",mnav).forEach(function(a){a.addEventListener("click",function(){mnav.classList.remove("open")})});}

  /* ===== калькулятор сметы ===== */
  var CALC={
    box:{t:"Световые короба / лайтбоксы",u:"кв. м",p:299,mode:"area"},
    fasad:{t:"Вывески фасадные",u:"кв. м",p:250,mode:"area"},
    kronsh:{t:"Панель-кронштейны",u:"кв. м",p:300,mode:"area"},
    krysha:{t:"Крышные установки",u:"кв. м",p:350,mode:"area"},
    vhod:{t:"Оформление входных групп",u:"кв. м",p:380,mode:"area"},
    banner:{t:"Баннеры / растяжки",u:"кв. м",p:12,mode:"area"},
    vitrina:{t:"Оклейка витрин плёнкой",u:"кв. м",p:25,mode:"area"},
    avto:{t:"Брендирование авто",u:"кв. м",p:30,mode:"area"},
    bukvy:{t:"Объёмные буквы с подсветкой",u:"см высоты",p:5,mode:"letters"},
    neon:{t:"Неоновые вывески",u:"шт.",p:120,mode:"count"},
    shtender:{t:"Штендеры / мимоходы",u:"шт.",p:150,mode:"count"},
    tablichka:{t:"Таблички на двери",u:"шт.",p:10,mode:"count"},
    montazh:{t:"Монтаж конструкций",u:"констр.",p:100,mode:"count"},
    maket:{t:"Дизайн-макет",u:"шт.",p:50,mode:"count"},
    freza:{t:"Фрезеровка / резка",u:"пог. м",p:1.3,mode:"len"},
    soglas:{t:"Согласование и паспорт",u:"паспорт",p:190,mode:"count"}
  };
  var cSel=$("#cItem");
  if(cSel){
    Object.keys(CALC).forEach(function(k){
      var o=document.createElement("option");o.value=k;o.textContent=CALC[k].t;cSel.appendChild(o);
    });
    var fArea=$("#fArea"),fCount=$("#fCount"),fLet=$("#fLet"),sum=$("#cSum"),det=$("#cDet"),go=$("#cGo");
    function fmt(n){
      var r=Math.round(n*100)/100;
      return String(r).replace(".",",").replace(/\B(?=(\d{3})+(?!\d))/g," ");
    }
    function num(el,d){var v=parseFloat(String(el&&el.value||"").replace(",","."));return isFinite(v)&&v>0?v:d}
    function calc(){
      var c=CALC[cSel.value],total=0,d="";
      if(c.mode==="area"){
        var w=num($("#cW"),0),h=num($("#cH"),0);total=w*h*c.p;
        d=w&&h?(fmt(w)+" × "+fmt(h)+" м = "+fmt(w*h)+" кв. м × "+fmt(c.p)+" р."):"Укажите ширину и высоту в метрах";
      }else if(c.mode==="count"){
        var q=num($("#cQ"),1);total=q*c.p;
        d=fmt(q)+" × "+fmt(c.p)+" р. за "+c.u;
      }else if(c.mode==="len"){
        var l=num($("#cL"),0);total=l*c.p;
        d=fmt(l)+" пог. м × "+fmt(c.p)+" р.";
      }else{
        var hh=num($("#cHh"),0),qq=num($("#cQq"),1);total=hh*qq*c.p;
        d=hh?(fmt(hh)+" см × "+fmt(qq)+" букв. × "+fmt(c.p)+" р. за 1 см высоты"):"Укажите высоту буквы в см и количество";
      }
      fArea.style.display=c.mode==="area"?"grid":"none";
      fCount.style.display=c.mode==="count"?"grid":"none";
      fLet.style.display=c.mode==="letters"?"grid":"none";
      if($("#fLen"))$("#fLen").style.display=c.mode==="len"?"grid":"none";
      sum.innerHTML="от "+fmt(total)+" <small>р.</small>";
      det.textContent=d+". Цена предварительная: точную сумму и материалы подтвердим после замера.";
      go.setAttribute("data-sum","от "+fmt(total)+" р. ("+c.t+")");
      go.setAttribute("data-det",d);
    }
    ["input","change"].forEach(function(ev){
      document.addEventListener(ev,function(e){if(e.target&&e.target.closest&&e.target.closest(".calc"))calc()});
    });
    cSel.addEventListener("change",calc);
    calc();
    if(go){go.addEventListener("click",function(e){
      var t="Здравствуйте! Расчёт с сайта: "+cSel.options[cSel.selectedIndex].text+". "+go.getAttribute("data-det")+". Предварительно "+go.getAttribute("data-sum")+". Пришлите, пожалуйста, точную стоимость.";
      window.open("https://wa.me/375255069612?text="+encodeURIComponent(t),"_blank");
    });}
  }

  /* форма */
  $$("form[data-wa]").forEach(function(f){
    f.addEventListener("submit",function(e){
      e.preventDefault();
      var d=new FormData(f),lines=["Заявка с сайта:"];
      d.forEach(function(v,k){if(String(v).trim())lines.push(k+": "+v)});
      window.open("https://wa.me/375255069612?text="+encodeURIComponent(lines.join("\n")),"_blank");
      var ok=$(".form__ok",f);if(ok){ok.classList.add("on");}
      f.reset();
    });
  });

  /* год */
  $$("[data-year]").forEach(function(e){e.textContent=new Date().getFullYear()});
})();
