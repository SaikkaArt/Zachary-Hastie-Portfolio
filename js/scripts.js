/*!
* Start Bootstrap - Resume v7.0.6 (https://startbootstrap.com/theme/resume)
* Copyright 2013-2023 Start Bootstrap
* Licensed under MIT (https://github.com/StartBootstrap/startbootstrap-resume/blob/master/LICENSE)
*/
//
// Scripts
// 

window.addEventListener('DOMContentLoaded', event => {

    // Activate Bootstrap scrollspy on the main nav element
    const sideNav = document.body.querySelector('#sideNav');
    if (sideNav) {
        new bootstrap.ScrollSpy(document.body, {
            target: '#sideNav',
            rootMargin: '0px 0px -40%',
        });
    };

    // Collapse responsive navbar when toggler is visible
    const navbarToggler = document.body.querySelector('.navbar-toggler');
    const responsiveNavItems = [].slice.call(
        document.querySelectorAll('#navbarResponsive .nav-link')
    );
    responsiveNavItems.map(function (responsiveNavItem) {
        responsiveNavItem.addEventListener('click', () => {
            if (window.getComputedStyle(navbarToggler).display !== 'none') {
                navbarToggler.click();
            }
        });
    });

});

document.querySelector('.container-fluid').insertAdjacentHTML(
  'beforeend',
  `<footer class="site-footer">
    <span>&copy; 2026 by Zachary Hastie</span>
    <a href="mailto:zhastie755@gmail.com">Contact: zhastie755@gmail.com</a>
  </footer>`
);

(function(){
  var box=document.createElement('div');
  box.className='lightbox';
  box.innerHTML='<img alt="">';
  document.body.appendChild(box);
  var big=box.querySelector('img');
  function close(){box.classList.remove('open');}
  document.addEventListener('click',function(e){
    var img=e.target.closest('.work-block img');
    if(!img) return;
    big.src=img.currentSrc||img.src;
    box.classList.add('open');
  });
  box.addEventListener('click',close);
  document.addEventListener('keydown',function(e){if(e.key==='Escape')close();});
})();

document.querySelectorAll('.work-frame.carousel').forEach(function(c){
  var n=c.querySelectorAll('.carousel-item').length;
  if(n<2||c.querySelector('.carousel-indicators')) return;
  var d=document.createElement('div');
  d.className='carousel-indicators';
  for(var i=0;i<n;i++){
    var b=document.createElement('button');
    b.type='button';
    b.setAttribute('data-bs-target','#'+c.id);
    b.setAttribute('data-bs-slide-to',i);
    b.setAttribute('aria-label','Slide '+(i+1));
    if(i===0){b.className='active';b.setAttribute('aria-current','true');}
    d.appendChild(b);
  }
  c.appendChild(d);
});

(function(){
  function cmd(frame, fn){
    frame.contentWindow.postMessage(JSON.stringify({event:'command', func:fn, args:''}), '*');
  }
  var io = new IntersectionObserver(function(entries){
    entries.forEach(function(e){
      cmd(e.target, e.isIntersecting ? 'playVideo' : 'pauseVideo');
    });
  }, {threshold:0.6});
  document.querySelectorAll('.rig-video iframe').forEach(function(f){ io.observe(f); });
})();

/* Keep the current page highlighted in the sidebar */
(function () {
  function markCurrentPage() {
    var current = location.pathname.split('/').pop().replace(/\.html$/, '') || 'index';
    document.querySelectorAll('#sideNav .navbar-nav > .nav-item > .nav-link').forEach(function (a) {
      var target = (a.getAttribute('href') || '').replace(/\.html$/, '');
      a.classList.toggle('active', target === current);
    });
  }
  markCurrentPage();
  document.body.addEventListener('activate.bs.scrollspy', markCurrentPage);
})();