'use strict';
const toggle = document.querySelector('.menu-toggle');
const mobileNav = document.querySelector('.mobile-nav');
function closeMenu(){if(!toggle)return;toggle.setAttribute('aria-expanded','false');mobileNav.hidden=true;document.body.classList.remove('menu-open');}
toggle?.addEventListener('click',()=>{const open=toggle.getAttribute('aria-expanded')!=='true';toggle.setAttribute('aria-expanded',String(open));mobileNav.hidden=!open;document.body.classList.toggle('menu-open',open);});
document.addEventListener('keydown',e=>{if(e.key==='Escape'){closeMenu();toggle?.focus();}});
mobileNav?.querySelectorAll('a').forEach(a=>a.addEventListener('click',closeMenu));
window.addEventListener('resize',()=>{if(window.innerWidth>800)closeMenu();});
document.querySelectorAll('.thumb').forEach(button=>button.addEventListener('click',()=>{const main=document.querySelector('#gallery-image');main.src=button.dataset.src;main.alt=button.dataset.caption;document.querySelector('#gallery-caption').textContent=button.dataset.caption;document.querySelectorAll('.thumb').forEach(b=>b.setAttribute('aria-pressed',String(b===button)));}));
const form=document.querySelector('#inquiry-form');
if(form){
 const status=form.querySelector('.form-status');const submit=form.querySelector('button[type=submit]');const product=form.querySelector('[name=product]');const no=form.querySelector('[name=product_no]');
 const params=new URLSearchParams(location.search);const requested=params.get('product');const option=Array.from(product.options).find(o=>o.value===requested);
 if(option)product.value=option.value;
 const intent=params.get('intent');
 const heading=form.querySelector('#inquiry');
 const hint=form.querySelector('#message-hint');
 const note=form.querySelector('#product-note');
 const message=form.querySelector('[name=message]');
 if(intent==='documentation'){
  heading.textContent='Request Specifications';
  hint.textContent='You can edit the message to list any particular documents you need.';
  if(!message.value)message.value='Could you please send me the product specification and let me know which supporting documents are available?';
 }else if(intent==='sample'){
  heading.textContent='Request a Sample';
  hint.textContent='Please include the sample quantity and destination country if known.';
  if(!message.value)message.value='Could you please confirm sample availability, preparation time and delivery costs?';
 }else if(intent==='quote'){
  heading.textContent='Request a Quote';
  hint.textContent='Please include your approximate quantity and destination if known.';
 }
 function updateProduct(){
  no.value=product.selectedOptions[0]?.dataset.no||'';
  if(product.value==='Fresh Vegetables'){
   note.textContent='Please include the name of the vegetable in your message.';
  }else if(no.value==='13'){
   note.textContent='We need to confirm production availability before quoting for sweet potato pellets.';
  }else{
   note.textContent='';
  }
 }
 updateProduct();
 product.addEventListener('change',updateProduct);
 window.addEventListener('pageshow',updateProduct);
 const setState=(type,text)=>{status.dataset.state=type;status.textContent=text;};
 form.addEventListener('submit',async event=>{
  event.preventDefault();if(!form.reportValidity())return;
  if(form.querySelector('[name=_gotcha]').value)return;
  const data=new FormData(form);data.set('product_no',product.selectedOptions[0]?.dataset.no||'');
  if(!data.get('product')){setState('error','Please select a product or Other ingredient enquiry.');product.focus();return;}
  submit.disabled=true;submit.textContent='Sending…';form.setAttribute('aria-busy','true');setState('sending','Sending your enquiry. Please wait.');
  const controller=new AbortController();const timeout=setTimeout(()=>controller.abort(),25000);
  try{
   const response=await fetch(form.action,{method:'POST',body:data,headers:{Accept:'application/json'},signal:controller.signal});
   let result={};try{result=await response.json();}catch(_e){}
   if(!response.ok||result.ok!==true)throw new Error('Service did not confirm acceptance');
   setState('success','Thank you. Your enquiry has been accepted by our form service. We will review it and reply by email.');
   message.value='';
  }catch(_error){setState('error','Your enquiry could not be confirmed as sent. Your details are kept here. Please retry or email sales@bw-east.com directly.');}
  finally{clearTimeout(timeout);submit.disabled=false;submit.textContent='Send Enquiry';form.removeAttribute('aria-busy');}
 });
}
