(function(){
var $=function(s){return document.getElementById(s)};
$('go').onclick=function(){
  var r=document.querySelector('input[name=qd]:checked'),n=$('qn').value.trim(),p=$('qp').value.trim(),e=$('qe');
  if(!n||!p){e.textContent='Please add your name and phone number so we can reach you.';e.classList.remove('shake');void e.offsetWidth;e.classList.add('shake');(n?$('qp'):$('qn')).focus();return}
  try{sessionStorage.setItem('dcgt',JSON.stringify({name:n,phone:p,email:$('qm').value.trim()}))}catch(x){}
  var q=[];if(r&&r.value!=='Not sure yet')q.push('dest='+encodeURIComponent(r.value));if($('qw').value.trim())q.push('dates='+encodeURIComponent($('qw').value.trim()));
  location.href='enquiry/enquiry.html'+(q.length?'?'+q.join('&'):'');
};
})();
