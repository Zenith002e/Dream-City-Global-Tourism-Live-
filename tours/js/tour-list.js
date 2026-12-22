(function(){
 var cards=[].slice.call(document.querySelectorAll('.tour-card')),btns=[].slice.call(document.querySelectorAll('.filter-btn')),q=document.getElementById('q'),empty=document.getElementById('empty'),count=document.getElementById('count'),cat='all';
 cards.forEach(function(c){var d=c.querySelector('.duration'),w=document.createElement('div');w.className='badges';
  if(d)d.hidden=true;if(d)w.innerHTML+='<span>'+d.textContent+'</span>';
  if(/honeymoon/.test(c.dataset.category))w.innerHTML+='<span class="hm">Honeymoon \u2665</span>';
  c.insertBefore(w,c.firstChild)});
 function apply(){var s=q.value.trim().toLowerCase(),n=0;
  cards.forEach(function(c){var ok=(cat==='all'||c.dataset.category.indexOf(cat)>-1)&&(!s||c.textContent.toLowerCase().indexOf(s)>-1);
   c.style.display=ok?'':'none';
   if(ok){n++;c.classList.remove('pop');void c.offsetWidth;c.style.animationDelay=Math.min(n,8)*55+'ms';c.classList.add('pop')}});
  empty.hidden=n>0;count.textContent=n+(n===1?' trip':' trips')}
 btns.forEach(function(b){b.onclick=function(){btns.forEach(function(x){x.classList.remove('active')});b.classList.add('active');cat=b.dataset.cat;apply()}});
 q.addEventListener('input',apply);apply();
})();
