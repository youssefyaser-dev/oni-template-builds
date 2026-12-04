(function(){
  var h=document.querySelector('.site-header'),t=document.querySelector('.toggle');
  if(t&&h){t.addEventListener('click',function(){var o=h.classList.toggle('open');t.setAttribute('aria-expanded',o)})}
  var els=document.querySelectorAll('.reveal');var st=location.search.indexOf('static')>-1;
  if('IntersectionObserver' in window&&!st){
    var io=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target)}})},{threshold:.12});
    els.forEach(function(el){io.observe(el)});
  }else{els.forEach(function(el){el.classList.add('in')})}
  // cart counter
  var cc=document.querySelector('[data-cart]');var cn=0;document.querySelectorAll('[data-add]').forEach(function(b){b.addEventListener('click',function(e){e.preventDefault();cn++;if(cc)cc.textContent=cn;b.textContent='Added'})});
  var y=document.getElementById('year');if(y)y.textContent=new Date().getFullYear();
  // portfolio filter
  var fb=document.querySelectorAll('.filters button');
  fb.forEach(function(b){b.addEventListener('click',function(){
    fb.forEach(function(x){x.classList.remove('on')});b.classList.add('on');
    var k=b.getAttribute('data-filter');
    document.querySelectorAll('[data-cat]').forEach(function(p){p.style.display=(k==='all'||p.getAttribute('data-cat')===k)?'':'none'});
  })});
  // forms: validate in the browser. Add an action URL to send real messages (see docs/DOCUMENTATION.txt).
  document.querySelectorAll('form[data-form]').forEach(function(f){
    f.addEventListener('submit',function(e){
      var ok=true;
      f.querySelectorAll('[required]').forEach(function(i){
        var er=i.parentNode.querySelector('.error');
        if(!i.value.trim()||(i.type==='email'&&!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(i.value))){ok=false;if(er)er.textContent='Please check this field.'}
        else if(er){er.textContent=''}
      });
      if(!ok||!f.getAttribute('action')){e.preventDefault()}
      if(ok&&!f.getAttribute('action')){var n=f.querySelector('.notice');if(n)n.classList.add('show');f.reset()}
    });
  });
})();
