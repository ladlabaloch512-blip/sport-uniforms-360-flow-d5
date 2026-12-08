
document.querySelectorAll('[data-menu-btn]').forEach(function(b){
  b.addEventListener('click',function(){
    var t=document.querySelector(b.getAttribute('data-menu-btn'));
    var open=t.classList.toggle('open');
    b.setAttribute('aria-expanded',open);
    document.body.classList.toggle('menu-open',open);
  });
});
document.querySelectorAll('.drawer a').forEach(function(a){
  a.addEventListener('click',function(){
    document.querySelectorAll('.drawer.open').forEach(function(d){d.classList.remove('open')});
    document.body.classList.remove('menu-open');
    document.querySelectorAll('[data-menu-btn]').forEach(function(b){b.setAttribute('aria-expanded','false')});
  });
});
document.querySelectorAll('[data-quote-form]').forEach(function(f){
  f.addEventListener('submit',function(e){
    e.preventDefault();
    var parts=['Hello Sport Uniforms 360, I would like a quote.'];
    f.querySelectorAll('[data-msg]').forEach(function(el){
      if(el.value){parts.push(el.getAttribute('data-msg')+': '+el.value);}
    });
    window.open('https://wa.me/14067438678?text='+encodeURIComponent(parts.join(' ')),'_blank');
  });
});
/* Customizer chips: single-select per group, choices go out on WhatsApp. */
document.querySelectorAll('[data-chip-group]').forEach(function(g){
  g.querySelectorAll('.chip').forEach(function(ch){
    ch.addEventListener('click',function(){
      g.querySelectorAll('.chip').forEach(function(c){c.classList.remove('sel')});
      ch.classList.add('sel');
    });
  });
});
document.querySelectorAll('[data-customizer-send]').forEach(function(btn){
  btn.addEventListener('click',function(){
    var panel=btn.closest('[data-customizer]');
    var parts=['Hello Sport Uniforms 360, here are my kit choices.'];
    panel.querySelectorAll('[data-chip-group]').forEach(function(g){
      var sel=g.querySelector('.chip.sel');
      if(sel){parts.push(g.getAttribute('data-chip-group')+': '+sel.textContent.trim());}
    });
    panel.querySelectorAll('select[data-msg]').forEach(function(el){
      if(el.value){parts.push(el.getAttribute('data-msg')+': '+el.value);}
    });
    panel.querySelectorAll('.swatch.sel').forEach(function(sw){
      parts.push('Colour: '+sw.getAttribute('data-colour'));
    });
    window.open('https://wa.me/14067438678?text='+encodeURIComponent(parts.join(' ')),'_blank');
  });
});
document.querySelectorAll('.swatch').forEach(function(sw){
  sw.addEventListener('click',function(){
    var panel=sw.closest('[data-customizer]');
    panel.querySelectorAll('.swatch').forEach(function(s){s.classList.remove('sel')});
    sw.classList.add('sel');
  });
});
/* Measured-height animation for FAQ + expanding details, both directions.
   JS-off fallback: native <details> toggling still works untouched. */
document.querySelectorAll('details[data-hanim]').forEach(function(det){
  var summary=det.querySelector('summary');
  var body=det.querySelector('.faq-body,.det-body');
  if(!summary||!body){return;}
  var busy=false;
  function cleanup(){body.style.height='';body.style.transition='';body.style.overflow='';busy=false;}
  summary.addEventListener('click',function(e){
    e.preventDefault();
    if(busy){return;}
    busy=true;
    if(!det.open){
      det.open=true;
      body.style.overflow='hidden';
      body.style.height='0px';
      var target=body.scrollHeight;
      requestAnimationFrame(function(){requestAnimationFrame(function(){
        body.style.transition='height .34s ease';body.style.height=target+'px';});});
      setTimeout(cleanup,380);
    }else{
      body.style.overflow='hidden';
      body.style.height=body.scrollHeight+'px';
      requestAnimationFrame(function(){requestAnimationFrame(function(){
        body.style.transition='height .34s ease';body.style.height='0px';});});
      setTimeout(function(){det.open=false;cleanup();},380);
    }
  });
});
/* Entrance motion: transform-only, from a fully visible state, JS-added pre-state. */
if('IntersectionObserver' in window){
  var io=new IntersectionObserver(function(entries){
    entries.forEach(function(en){
      if(en.isIntersecting){en.target.classList.add('inview');io.unobserve(en.target);}
    });
  },{threshold:0.12});
  document.querySelectorAll('[data-anim]').forEach(function(el){
    el.classList.add('anim-pre');io.observe(el);
  });
}
