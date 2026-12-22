(function(){
var $=function(s){return document.querySelector(s)},f=$('#f');
function val(n){var r=f.querySelector('input[name='+n+']:checked');return r?r.value:''}
function data(){return{dest:val('dest'),budget:val('budget'),ttype:val('ttype'),dates:$('#dates').value.trim(),pax:$('#pax').textContent,name:$('#name').value.trim(),phone:$('#phone').value.trim(),email:$('#email').value.trim(),notes:$('#notes').value.trim()}}
function paint(){var d=data();$('#t-dest').textContent=d.dest||'Anywhere';$('#t-name').textContent=d.name||'Your name';$('#t-dates').textContent=d.dates||'Flexible';$('#t-pax').textContent=d.pax;$('#t-bud').textContent=d.budget||'Not sure yet';$('#t-type').textContent=d.ttype||'Not sure yet'}
f.addEventListener('input',paint);f.addEventListener('change',paint);
document.querySelectorAll('.step button').forEach(function(b){b.onclick=function(){$('#pax').textContent=Math.max(1,Math.min(30,+$('#pax').textContent+ +b.dataset.s));paint()}});
function msg(d){return "Hi Dream City! I'd like to plan a trip.\n\nDestination: "+(d.dest||'Not sure yet')+"\nTrip type: "+(d.ttype||'Not sure yet')+"\nDates: "+(d.dates||'Flexible')+"\nTravellers: "+d.pax+"\nBudget per person: "+(d.budget||'Not sure yet')+"\n\nName: "+d.name+"\nPhone: "+d.phone+(d.email?"\nEmail: "+d.email:"")+(d.notes?"\nNotes: "+d.notes:"")}
function ok(d){var e=$('#err');if(!d.name||!d.phone){e.textContent='Please add your name and phone number so we can reach you.';e.classList.remove('shake');void e.offsetWidth;e.classList.add('shake');(d.name?$('#phone'):$('#name')).focus();return false}e.textContent='';return true}
$('#wa').onclick=function(){var d=data();if(ok(d))window.open('https://wa.me/919823385848?text='+encodeURIComponent(msg(d)),'_blank')};
$('#em').onclick=function(){var d=data();if(ok(d))location.href='mailto:dreamcityglobaltourism@gmail.com?subject='+encodeURIComponent('Trip enquiry: '+(d.dest||'Not sure yet'))+'&body='+encodeURIComponent(msg(d))};
var sp=new URLSearchParams(location.search),q=sp.get('dest');if(sp.get('dates'))$('#dates').value=sp.get('dates');if(sp.get('type')==='custom'){var ct=f.querySelector('input[name=ttype][value="Customized private trip"]');if(ct)ct.checked=true}try{var sv=JSON.parse(sessionStorage.getItem('dcgt')||'null');if(sv){$('#name').value=sv.name||'';$('#phone').value=sv.phone||'';$('#email').value=sv.email||''}}catch(x){}
if(q){q=q.toLowerCase();f.querySelectorAll('input[name=dest]').forEach(function(i){if(i.dataset.k.split(',').some(function(k){return k&&q.indexOf(k)>-1}))i.checked=true})}
paint();
})();
