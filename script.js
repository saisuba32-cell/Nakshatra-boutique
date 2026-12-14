
const menuButton=document.querySelector('.menu-btn');
const nav=document.querySelector('.nav');
if(menuButton&&nav){menuButton.addEventListener('click',()=>{nav.classList.toggle('open');menuButton.setAttribute('aria-expanded',nav.classList.contains('open'));});}
document.querySelectorAll('.filter').forEach(button=>button.addEventListener('click',()=>{
  document.querySelectorAll('.filter').forEach(b=>b.classList.remove('active'));
  button.classList.add('active');
  const category=button.dataset.filter;
  document.querySelectorAll('.product').forEach(card=>{card.hidden=category!=='all'&&card.dataset.category!==category;});
}));
const contactForm=document.querySelector('#contactForm');
if(contactForm){contactForm.addEventListener('submit',e=>{
  e.preventDefault();
  const data=new FormData(contactForm);
  const subject=encodeURIComponent('Nakshatra Boutique enquiry');
  const body=encodeURIComponent(`Name: ${data.get('name')}\\nEmail: ${data.get('email')}\\nPhone: ${data.get('phone')}\\nMessage: ${data.get('message')}`);
  document.querySelector('#formMessage').textContent='Your email app will open with your enquiry. Please send the email to complete your message.';
  window.location.href=`mailto:?subject=${subject}&body=${body}`;
});}
document.querySelectorAll('[data-year]').forEach(el=>el.textContent=new Date().getFullYear());
