const fileInput=document.querySelector('#file'), player=document.querySelector('#player'), statusEl=document.querySelector('#status');
let currentUrl=null, micStream=null;
fileInput.addEventListener('change',()=>{
  const file=fileInput.files?.[0]; if(!file)return;
  if(currentUrl)URL.revokeObjectURL(currentUrl);
  currentUrl=URL.createObjectURL(file); player.src=currentUrl; player.hidden=false;
  document.querySelector('#filename').textContent=file.name;
  statusEl.textContent='تم تحميل الملف محلياً. محرك فصل الموسيقى لم يُربط بعد.';
});
document.querySelector('#strength').addEventListener('input',e=>document.querySelector('#strengthValue').textContent=e.target.value+'%');
document.querySelectorAll('.choice').forEach(btn=>btn.addEventListener('click',()=>{
  document.querySelectorAll('.choice').forEach(b=>b.classList.remove('active'));btn.classList.add('active');
  statusEl.textContent='تم اختيار مخرج الصوت: '+(btn.dataset.output==='speaker'?'سماعة الهاتف':'سماعات الأذن')+'. اختيار المخرج الفعلي يتحكم به iOS.';
}));
document.querySelector('#micBtn').addEventListener('click',async()=>{
  try{
    if(micStream){micStream.getTracks().forEach(t=>t.stop());micStream=null;statusEl.textContent='تم إيقاف الميكروفون.';document.querySelector('#micBtn').textContent='اختبار الميكروفون';return;}
    micStream=await navigator.mediaDevices.getUserMedia({audio:true});
    statusEl.textContent='الميكروفون يعمل. لا يتم تسجيل الصوت أو حفظه. أوقف الاختبار عند الانتهاء.';
    document.querySelector('#micBtn').textContent='إيقاف اختبار الميكروفون';
  }catch(err){statusEl.textContent='تعذر تشغيل الميكروفون. تأكد من السماح بالوصول واستخدام اتصال HTTPS.';}
});
if('serviceWorker' in navigator)window.addEventListener('load',()=>navigator.serviceWorker.register('./sw.js').catch(()=>{}));
