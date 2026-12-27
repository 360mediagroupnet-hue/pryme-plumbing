// Enquiry form. Goes to Joel's inbox. If it can't be sent, the customer gets a ready-written text instead, so no job is lost.
(()=>{const f=document.getElementById('enquire');if(!f)return;
const msg=f.querySelector('.fmsg'),btn=f.querySelector('button');
const v=n=>f.elements[n].value.trim();
f.addEventListener('submit',async e=>{e.preventDefault();msg.textContent='';
  let bad=null;
  for(const n of ['name','phone','details']){const el=f.elements[n];
    const ok=n==='phone'?v(n).replace(/\D/g,'').length>=8:!!v(n);
    if(ok)el.removeAttribute('aria-invalid');else{el.setAttribute('aria-invalid','true');bad=bad||el}}
  if(bad){msg.textContent='Add your name, a phone number and what\u2019s going on.';bad.focus();return}
  if(v('_honey'))return;
  btn.disabled=true;btn.textContent='Sending\u2026';
  const c=new AbortController(),t=setTimeout(()=>c.abort(),15000);
  try{
    const r=await fetch('https://formsubmit.co/ajax/admin@prymeplumbing.com',{method:'POST',signal:c.signal,
      headers:{'Content-Type':'application/json',Accept:'application/json'},
      body:JSON.stringify({_subject:'Website enquiry: '+v('name')+(v('suburb')?', '+v('suburb'):''),_template:'table',
        Name:v('name'),Phone:v('phone'),Suburb:v('suburb'),Details:v('details'),Page:document.title})});
    const j=await r.json().catch(()=>({}));
    if(!r.ok||String(j.success)!=='true')throw 0;
    f.reset();msg.textContent='Thanks, Joel\u2019s got it. He\u2019ll be in touch. If it can\u2019t wait, ring 0438 485 022.';
  }catch(_){
    const body='Hi Joel, '+v('name')+' here, '+v('phone')+(v('suburb')?', '+v('suburb'):'')+'. '+v('details');
    const a=document.createElement('a');a.href='sms:+61438485022?&body='+encodeURIComponent(body);a.textContent='Tap here to text it to Joel';
    msg.textContent='That didn\u2019t send. ';msg.append(a,', or ring 0438 485 022.');
  }finally{clearTimeout(t);btn.disabled=false;btn.textContent='Send enquiry'}
});})();
