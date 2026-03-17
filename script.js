const navLinks = Array.from(document.querySelectorAll('.main-nav a'));
const currentCategory = document.getElementById('currentCategory');
const videos = Array.from(document.querySelectorAll('.managed-video'));

function setActive(section){
  const nav = section?.dataset.nav || 'home';
  const title = section?.dataset.title || 'HOME';
  currentCategory.textContent = title;
  navLinks.forEach(a => a.classList.toggle('active', a.dataset.nav === nav));
}

videos.forEach(video => {
  video.addEventListener('ended', () => {
    const shell = video.closest('.page-shell');
    if(shell) shell.classList.add('ended');
  });
});

const observer = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    const video = entry.target;
    const section = video.closest('.portfolio-page');
    const shell = video.closest('.page-shell');
    if(entry.isIntersecting){
      setActive(section);
      if(shell) shell.classList.remove('ended');
      try{ video.currentTime = 0; }catch(e){}
      const p = video.play();
      if(p && p.catch) p.catch(()=>{});
    } else {
      video.pause();
    }
  });
},{threshold:0.65});

videos.forEach(video => observer.observe(video));

// set initial state
const sections = Array.from(document.querySelectorAll('.portfolio-page'));
const sectionObserver = new IntersectionObserver((entries)=>{
  const visible = entries.filter(e=>e.isIntersecting).sort((a,b)=>b.intersectionRatio-a.intersectionRatio)[0];
  if(visible) setActive(visible.target);
},{threshold:[0.35,0.6,0.85]});
sections.forEach(s=>sectionObserver.observe(s));

if(window.SOE_CONFIG?.links){
  document.querySelectorAll('.hotspot-link').forEach(link=>{
    const key = link.dataset.linkKey;
    if(key && window.SOE_CONFIG.links[key]) link.href = window.SOE_CONFIG.links[key];
    else if(window.SOE_CONFIG.globalYoutube) link.href = window.SOE_CONFIG.globalYoutube;
  });
}
