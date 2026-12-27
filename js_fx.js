(function(){
  var SEL='.info-card,.form-card,.map-card,.faq-item,.story-slot,.calc-wrap .card,.quick-guide .card,.guide-card,.rw-wrap .card,.cta';
  var els=[].slice.call(document.querySelectorAll(SEL));
  if(!window.IntersectionObserver) return;
  var io=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target);}});},{threshold:.08});
  els.forEach(function(el,i){el.classList.add('fx');el.style.transitionDelay=(i%4)*.06+'s';io.observe(el);
    el.addEventListener('transitionend',function(){el.style.transitionDelay='';},{once:true});});
})();
