// The pre-rendered portfolio is ready to read before any script runs.
const $ = selector => document.querySelector(selector);

const nav = $('nav');
const menu = $('#mobile-nav');
const trigger = $('[aria-label="Toggle menu"]');
function toggleMenu(open) {
  menu.hidden = !open;
  trigger.setAttribute('aria-expanded', String(open));
}
trigger.onclick = () => toggleMenu(menu.hidden);
menu.onclick = () => toggleMenu(false);
document.addEventListener('keydown', e => {
  if (e.key === 'Escape' && !menu.hidden) {toggleMenu(false);trigger.focus()}
});
function sticky(){nav.classList.toggle('scrolled',scrollY>20)}
sticky();
addEventListener('scroll',sticky,{passive:true});

const hero=$('main>section');
const heading=$('main h2 [aria-hidden]');
const reduced=matchMedia('(prefers-reduced-motion: reduce)');
const prefix=heading.firstChild;
const word=heading.querySelector('.gradient-text');
let role=0, deleting=false, timer;
function type(){
  if(!deleting && word.textContent===ROLES[role]) deleting=true;
  if(deleting && !word.textContent){
    role=(role+1)%ROLES.length;
    prefix.textContent=role===1?"I'm an ":"I'm a ";
    deleting=false;
  }
  word.textContent=ROLES[role].slice(0,word.textContent.length+(deleting?-1:1));
  timer=setTimeout(type,deleting?55:word.textContent===ROLES[role]?1800:95);
}
function motion(){
  clearTimeout(timer);
  heading.hidden=reduced.matches;
  heading.previousElementSibling.classList.toggle('sr-only',!reduced.matches);
  if(!reduced.matches && hero.classList.contains('in-frame')) timer=setTimeout(type,1800);
}
reduced.addEventListener('change',motion);
const observer=new IntersectionObserver(entries=>entries.forEach(({target,isIntersecting})=>{
  if(target===hero){hero.classList.toggle('in-frame',isIntersecting);motion()}
  else target.classList.toggle('entered',isIntersecting);
}));
observer.observe(hero);
document.querySelectorAll('[data-reveal],#dashboard,#contact').forEach(el=>observer.observe(el));

const filters=[...document.querySelectorAll('#dashboard [aria-pressed]')];
const list=$('#dashboard [aria-live]');
const example=list.firstElementChild;
const more=$('#dashboard button:not([aria-pressed])');
let group=0, expanded=false;
function draw(){
  const rows=SKILLS.filter(s=>!group||s[2]===group);
  filters.forEach((b,i)=>b.setAttribute('aria-pressed',String(i===group)));
  more.hidden=rows.length<=5;
  more.textContent=expanded?'Show top 5':'Show all '+rows.length;
  list.replaceChildren(...rows.slice(0,expanded?20:5).map(([name,n])=>{
    const row=example.cloneNode(true);
    row.firstElementChild.textContent=name;
    row.lastElementChild.textContent=n.toLocaleString('en-US');
    row.querySelector('.skill-bar').style.width=n*100/SKILLS[0][1]+'%';
    return row;
  }));
}
filters.forEach((b,i)=>b.onclick=()=>{group=i;expanded=false;draw()});
more.onclick=()=>{expanded=!expanded;draw()};
$('#guide button').onclick=async e=>{
  const btn=e.currentTarget;
  btn.disabled=true;
  try {await import('/assets/guide.js')} catch {btn.disabled=false;btn.title='Please retry'}
};
const form=$('#contact form');
const fields=['name','email','subject','message'].map(id=>$('#'+id));
const status=document.createElement('p');
status.setAttribute('role','status');
form.append(status);
fields.forEach((field,i)=>{
  field.required=true;
  field.maxLength=[100,255,150,2000][i];
  field.oninput=()=>field.setCustomValidity('');
});
fields[1].type='email';
form.onsubmit=async e=>{
  e.preventDefault();
  const values=fields.map((el,i)=>{
    const value=el.value.trim();
    const min=[2,1,2,10][i];
    el.setCustomValidity(value.length<min?'Please enter at least '+min+' characters.':'');
    return value;
  });
  if(!form.reportValidity())return;
  const [name,email,subject,message]=values;
  const send=form.querySelector('button[type=submit]');
  send.disabled=true;
  status.textContent='Sending…';
  try{
    const response=await fetch('https://formsubmit.co/ajax/ds6739820@gmail.com',{
      method:'POST',headers:{'Content-Type':'application/json',Accept:'application/json'},
      body:JSON.stringify({name,email,_subject:'Portfolio Contact: '+subject,message,_template:'table',_captcha:'false'})
    });
    if(!response.ok||String((await response.json()).success)!=='true')throw Error();
    form.reset();status.textContent='Message sent!';
  }catch{status.textContent='Please try again or email me directly.'}
  finally{send.disabled=false}
};
