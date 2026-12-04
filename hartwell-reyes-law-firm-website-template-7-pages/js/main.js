(function(){
  var h=document.querySelector('.hd'),t=document.querySelector('.toggle');
  if(t&&h){t.addEventListener('click',function(){var o=h.classList.toggle('open');t.setAttribute('aria-expanded',o)})}
  var els=document.querySelectorAll('.reveal');
  if('IntersectionObserver' in window){
    var io=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target)}})},{threshold:.1});
    els.forEach(function(el){io.observe(el)});
  }else{els.forEach(function(el){el.classList.add('in')})}
  if(location.search.indexOf('static')>-1){document.documentElement.classList.add('static');els.forEach(function(el){el.classList.add('in')})}
  var y=document.getElementById('year');if(y)y.textContent=new Date().getFullYear();
  var fb=document.querySelectorAll('.filters button');
  fb.forEach(function(b){b.addEventListener('click',function(){
    fb.forEach(function(x){x.classList.remove('on')});b.classList.add('on');
    var k=b.getAttribute('data-filter');
    document.querySelectorAll('[data-cat]').forEach(function(p){p.style.display=(k==='all'||p.getAttribute('data-cat')===k)?'':'none'});
  })});
  document.querySelectorAll('form[data-form]').forEach(function(f){
    f.addEventListener('submit',function(e){
      e.preventDefault();var ok=true;
      f.querySelectorAll('[required]').forEach(function(i){
        var row=i.parentNode,bad=!i.value.trim()||(i.type==='email'&&!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(i.value));
        row.classList.toggle('bad',bad);if(bad)ok=false;
      });
      var m=f.querySelector('.ok');if(m)m.style.display=ok?'block':'none';
    });
  });
})();
