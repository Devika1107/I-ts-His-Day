const $=s=>document.querySelector(s);
$('#open').onclick=()=>{document.body.classList.remove('locked');$('main').scrollIntoView()};
const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target)}}));
document.querySelectorAll('.rv').forEach(e=>io.observe(e));
$('#gift').onclick=()=>{$('#gift').hidden=true;$('#wish').hidden=false};
