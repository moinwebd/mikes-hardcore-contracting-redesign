(function(){
  var btn=document.getElementById('menu-btn'),nav=document.getElementById('main-nav');
  if(btn&&nav){
    btn.addEventListener('click',function(){
      var open=nav.classList.toggle('open');
      btn.setAttribute('aria-expanded',open?'true':'false');
    });
  }
  var io=new IntersectionObserver(function(es){
    es.forEach(function(e){if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target);}});
  },{threshold:.12});
  document.querySelectorAll('.reveal').forEach(function(el,i){
    el.style.transitionDelay=((i%3)*90)+'ms';
    io.observe(el);
  });
  var form=document.getElementById('contact-form');
  if(form){
    form.addEventListener('submit',function(ev){
      ev.preventDefault();
      var name=document.getElementById('f-name').value.trim();
      var email=document.getElementById('f-email').value.trim();
      var service=document.getElementById('f-service').value;
      var msg=document.getElementById('f-msg').value.trim();
      var subject='Exterior project — '+service;
      var body='Name: '+name+'\nEmail: '+email+'\nService: '+service+'\n\n'+msg;
      window.location.href='mailto:mkd1313.md@gmail.com?subject='+encodeURIComponent(subject)+'&body='+encodeURIComponent(body);
      var note=document.getElementById('form-sent');
      if(note){note.hidden=false;}
    });
  }
})();
