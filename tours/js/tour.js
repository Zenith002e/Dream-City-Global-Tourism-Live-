(() => {
  const $ = id => document.getElementById(id);
  const query = new URLSearchParams(location.search);
  const id = query.get('id');
  if (!Object.hasOwn(tours, id)) {
    $('trip').innerHTML = '<div class="wrap missing"><h1>Tour not found</h1><a class="btn gold" href="tours.html">Browse tours</a></div>';
    return;
  }
  const tour = tours[id];
  const plan = tour.plans.find(p => p.id === query.get('plan')) || tour.plans[0];
  const length = plan.days.length;
  const icons = {
    left:'M20 12H4m7-7-7 7 7 7',right:'M4 12h16m-7-7 7 7-7 7',
    pin:'M20 10c0 6-8 12-8 12S4 16 4 10a8 8 0 1 1 16 0ZM15 10a3 3 0 1 1-6 0 3 3 0 0 1 6 0',
    camera:'M3 6h4l2-3h6l2 3h4q1 0 1 2v11q0 1-2 1H4q-2 0-2-1V8q0-2 1-2ZM16 13a4 4 0 1 1-8 0 4 4 0 1 1 8 0',
    bed:'M2 5v15m0-4h20v4m0-4v-4q0-3-3-3h-7v7M9 11a2 2 0 1 1-4 0 2 2 0 0 1 4 0',
    list:'M9 5h12M9 12h12M9 19h12M2 5l1 1 3-3M2 12l1 1 3-3M2 19l1 1 3-3',
    route:'M8 6a3 3 0 1 1-6 0 3 3 0 1 1 6 0h10a3 3 0 0 1 0 6H6a3 3 0 0 0 0 6h10m6 0a3 3 0 1 1-6 0 3 3 0 1 1 6 0',
    phone:'M4 3h4l2 5-3 2q2 5 7 7l2-3 5 2v4q-1 2-4 1Q4 17 3 6q0-2 1-3Z',
    down:'M6 9l6 6 6-6'
  };
  function icon(name) {
    return `<svg aria-hidden="true" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="${icons[name]}"/></svg>`;
  }
  document.querySelectorAll('[data-icon]').forEach(i => i.outerHTML = icon(i.dataset.icon));
  document.title = plan.title + ' | Dream City Global Tourism';
  $('cover').src = tour.photos[0];
  $('cover').alt = tour.name;
  $('place').textContent = tour.type === 'domestic' ? 'India' : 'International';
  $('length').textContent = length + ' days / ' + (length-1) + ' nights';
  $('title').textContent = plan.title;
  $('route').innerHTML = icon('pin') + plan.route.map(city => '<span>'+city+'</span>').join(icon('right'));
  $('photos').querySelector('span').textContent = 'View ' + tour.photos.length + ' photos';
  $('photos').hidden = tour.photos.length < 2;
  let current = 0;
  function photo(step) {
    current = (current + step + tour.photos.length) % tour.photos.length;
    $('large').src = tour.photos[current];
    $('large').alt = tour.name + ' scenery';
    $('photoNumber').textContent = tour.name + '  ·  ' + (current+1) + ' / ' + tour.photos.length;
  }
  $('photos').onclick = () => { photo(0); $('gallery').showModal(); };
  $('next').onclick = () => photo(1);
  $('prev').onclick = () => photo(-1);
  $('gallery').onkeydown = e => {
    if (e.key === 'ArrowLeft') photo(-1);
    if (e.key === 'ArrowRight') photo(1);
  };
  document.querySelectorAll('dialog').forEach(dialog => {
    dialog.querySelector('.dismiss').onclick = () => dialog.close();
    dialog.addEventListener('click', e => {
      const rect = dialog.getBoundingClientRect();
      if (e.target === dialog && (e.clientX < rect.left || e.clientX > rect.right ||
          e.clientY < rect.top || e.clientY > rect.bottom)) dialog.close();
    });
  });

  $('versions').hidden = tour.plans.length < 2;
  $('versions').innerHTML = tour.plans.map(p =>
    `<a href="?id=${id}&amp;plan=${p.id}" ${p===plan?'aria-current="page"':''}>${p.days.length} days · ${({classic:'Classic',group:'Group of 30',soul:'Grand tour',volvo:'Volvo',cruise:'Cruise'})[p.id] || tour.name}</a>`
  ).join('');
  const tabs = document.querySelectorAll('[data-panel]');
  for (const tab of tabs) tab.onclick = () => {
    for (const other of tabs) {
      other.setAttribute('aria-pressed', other === tab);
      $(other.dataset.panel).hidden = other !== tab;
    }
  };
  $('days').innerHTML = plan.days.map((day,i) => `
    <details ${i===0?'open':''}>
      <summary><b>Day ${i+1}<time></time></b><span>${day.title}</span>${icon('down')}</summary>
      <div class="story">
        ${day.photo != null ? '<img src="'+tour.photos[day.photo]+'" alt="" loading="lazy">':''}
        <p>${day.text}</p>
        ${day.stay?'<small>'+icon('bed')+(day.stay==='Overnight coach'?day.stay:'Night in '+day.stay)+'</small>':''}
        ${day.drive?'<small>'+icon('route')+day.drive+'</small>':''}
      </div>
    </details>`).join('');
  const days = Array.from($('days').children);
  const expanded = () => days.every(d => d.open);
  $('expand').onclick = () => {
    const next = !expanded();
    days.forEach(d => d.open = next);
  };
  days.forEach(d => d.ontoggle = () => $('expand').textContent = expanded() ? 'Collapse all' : 'Expand all');
  $('hotelTab').hidden = !plan.hotels;
  for (const [city, names] of Object.entries(plan.hotels || {})) {
    const nights = plan.days.filter(d => d.stay === city).length;
    const label = document.createElement('label');
    label.textContent = city + ' · ' + nights + (nights===1?' night':' nights');
    const select = document.createElement('select');
    select.dataset.city = city;
    select.add(new Option('Let DCGT recommend', ''));
    names.forEach(name => select.add(new Option(name)));
    label.append(select);
    $('choices').append(label);
  }
  $('info').querySelector('h2').textContent = plan.includes ? 'Package includes' : 'Trip highlights';
  $('info').querySelector('ul').innerHTML = (plan.includes || plan.features).map(x => '<li>'+x+'</li>').join('');
  $('notes').textContent = plan.notes || '';
  $('suggestions').innerHTML = ['kerala','vietnam','himachal','rajasthan'].filter(k => k!==id).slice(0,3).map(k =>
    `<a href="?id=${k}"><img loading="lazy" src="${tours[k].photos[0]}" alt=""><span>${tours[k].name} ${icon('right')}</span></a>`).join('');

  const group = plan.id === 'group';
  const hint = group ? 'This itinerary is for 30 travellers. Choose another duration for smaller groups.'
    : id==='kashmir' ? 'Starting rate per person for groups of six or more. Ask for smaller group rates.'
    : id==='ladakh' ? 'Fixed departures only. Request the next available group date.'
    : id==='dubai' ? 'Group departures are on Fridays.'
    : 'DCGT will confirm your price and availability before you book.';
  $('condition').textContent = hint;
  $('rateLabel').textContent = plan.price ? 'Starting from' : 'Plan your trip';
  $('rate').textContent = plan.price || 'Price on request';
  $('mobilePrice').textContent = plan.price ? 'From '+plan.price : 'Price on request';
  const departure = $('departure');
  const today = new Date();
  departure.min = new Date(today - today.getTimezoneOffset()*60000).toISOString().slice(0,10);
  const format = d => d.toLocaleDateString('en-GB',{day:'numeric',month:'short',year:'numeric'});
  let range = '';
  function updateDates() {
    const start = new Date(departure.value+'T12:00:00');
    const valid = Number.isFinite(+start);
    departure.setCustomValidity(valid && id==='dubai' && start.getDay()!==5 ? 'Select a Friday for this departure.' : '');
    const end = new Date(start);
    end.setDate(end.getDate()+length-1);
    days.forEach((day,i) => {
      const date = new Date(start);
      date.setDate(date.getDate()+i);
      day.querySelector('time').textContent = valid && departure.validity.valid
        ? date.toLocaleDateString('en-GB',{day:'numeric',month:'short'}) : '';
    });
    range = valid ? format(start)+' – '+format(end) : '';
    $('dates').textContent = valid && departure.validity.valid ? 'Return on '+format(end) : '';
  }
  departure.oninput = updateDates;
  window.addEventListener("pageshow",updateDates);
  let adults = group ? 30 : 2, children = 0;
  $('guests').innerHTML = ['Adults','Children'].map((label,i) =>
    `<div class="spread">${label}<div><button type="button" aria-label="Fewer ${label}" data-change="-1">−</button><output aria-live="polite"></output><button type="button" aria-label="More ${label}" data-change="1">+</button></div></div>`).join('');
  function showCounts() {
    [...$('guests').children].forEach((row,i) => {
      const value = i ? children : adults;
      row.querySelector('output').textContent = value;
      row.querySelectorAll('button').forEach(button => {
        const delta = Number(button.dataset.change);
        button.disabled = delta<0 ? value<=(i?0:1) : value>=99;
        button.onclick = () => {
          if (i) children += delta;
          else adults += delta;
          showCounts();
        };
      });
    });
    $('guests').setAttribute('aria-invalid',group && adults+children!==30);
    $('condition').textContent = group && adults+children!==30 ? 'Select a total of 30 adults and children for this itinerary.' : hint;
  }
  showCounts();
  $('booking').onsubmit = e => {
    e.preventDefault();
    updateDates();
    if (!$('booking').reportValidity()) return;
    if(group && adults+children!==30) {
      $('guests').querySelector('button:not(:disabled)').focus();
      return;
    }
    const stays = [...$('choices').querySelectorAll('select')].filter(s=>s.value).map(s=>s.dataset.city+' · '+s.value);
    $('summary').textContent = [
      plan.title+' · '+length+' days', plan.route.join(' → '),range,
      adults+(adults===1?' adult':' adults')+' · '+children+(children===1?' child':' children'),
      $('room').value,...stays,plan.price?'Starting rate shown: '+plan.price:'Price on request'
    ].join('\n');
    $('review').showModal();
    $('review').scrollTop = 0;
  };
  $('adjust').onclick = () => $('review').close();
  $('number').oninput = () => {
    const phone = $('number').value.trim();
    $('number').setCustomValidity(/^\+?[\d ()-]+$/.test(phone) && /^\d{7,15}$/.test(phone.replace(/\D/g,'')) ? '' : 'Enter a valid phone number with 7 to 15 digits.');
  };
  $('contact').onsubmit = e => {
    e.preventDefault();
    $('number').oninput();
    if (!$('contact').reportValidity()) return;
    const text = encodeURIComponent(['Hi Dream City, please check availability and send a booking quote.',
      $('summary').textContent, 'Name: '+$('guest').value.trim(),'Phone: '+$('number').value.trim(),$('message').value.trim()].join('\n'));
    if(e.submitter?.value==='email') location.href = 'mailto:dreamcityglobaltourism@gmail.com?subject='+encodeURIComponent('Booking request: '+plan.title)+'&body='+text;
    else window.open('https://wa.me/919823385848?text='+text,'_blank','noopener');
  };
})();
if (document.getElementById('planner')) {
  new IntersectionObserver(([entry]) => {
    document.body.classList.toggle('in-view', entry.isIntersecting);
  }).observe(document.getElementById('planner'));
}
