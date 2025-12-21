document.addEventListener('DOMContentLoaded', ()=>{
  // Ensure progress bars use their inline --p values (already set via styles)
  // Optionally animate (we set transition in CSS). Nothing else is required.
  // Simple accessibility tweak: add aria-valuenow to progress divs
  document.querySelectorAll('.progress > div, .small-progress > div').forEach(el=>{
    const p = getComputedStyle(el).getPropertyValue('--p').trim();
    if(p.endsWith('%')){
      const val = parseInt(p);
      el.setAttribute('aria-valuenow', String(val));
      el.setAttribute('role','progressbar');
      el.setAttribute('aria-valuemin','0');
      el.setAttribute('aria-valuemax','100');
    }
  });
});

// --- Alumni Mentors Feature ---
(() => {
  const mentors = [
    { id: 'm1', name: 'Aisha Khan', expertise: 'Full-stack, System Design', email: 'aisha.khan@example.com' },
    { id: 'm2', name: 'Ravi Patel', expertise: 'Data Science, ML', email: 'ravi.patel@example.com' },
    { id: 'm3', name: 'Meera Iyer', expertise: 'Frontend, React', email: 'meera.iyer@example.com' },
    { id: 'm4', name: 'Carlos Gomez', expertise: 'DevOps, Cloud', email: 'carlos.gomez@example.com' },
    { id: 'm5', name: 'Liam O\'Connor', expertise: 'Backend, APIs', email: 'liam.oconnor@example.com' }
  ];

  const STORAGE_KEY = 'placementpro:mentorRequests';

  function getRequests(){
    try{ return JSON.parse(localStorage.getItem(STORAGE_KEY) || '{}'); }catch(e){return {}}
  }

  function saveRequest(mentorId, payload){
    const all = getRequests();
    all[mentorId] = payload;
    localStorage.setItem(STORAGE_KEY, JSON.stringify(all));
  }

  function createNotification(message, type='info'){
    // simple inline notification (non-blocking)
    const n = document.createElement('div');
    n.textContent = message;
    n.style.position = 'fixed';
    n.style.right = '20px';
    n.style.bottom = '20px';
    n.style.padding = '10px 14px';
    n.style.borderRadius = '8px';
    n.style.background = type === 'success' ? '#16a34a' : (type === 'error' ? '#dc2626' : '#2563eb');
    n.style.color = 'white';
    n.style.zIndex = 9999;
    document.body.appendChild(n);
    setTimeout(()=>{ n.style.transition = 'opacity 300ms'; n.style.opacity = '0'; setTimeout(()=>n.remove(),300); }, 2500);
  }

  function renderMentors(list){
    const container = document.getElementById('mentorList');
    if(!container) return;
    container.innerHTML = '';
    list.forEach(m => {
      const item = document.createElement('div');
      item.className = 'mentor-item';
      item.innerHTML = `
        <div class="mentor-avatar">${m.name.split(' ').map(n=>n[0]).slice(0,2).join('')}</div>
        <div class="mentor-info">
          <div class="mentor-name">${m.name}</div>
          <div class="mentor-expertise">${m.expertise}</div>
        </div>
        <div class="mentor-actions">
          <button class="btn-mentor btn-connect" data-id="${m.id}">Connect</button>
          <button class="btn-mentor btn-request" data-id="${m.id}">Request Guidance</button>
        </div>
      `;
      container.appendChild(item);
    });
  }

  function init(){
    const search = document.getElementById('mentorSearch');
    if(search){
      search.addEventListener('input', e => {
        const q = e.target.value.trim().toLowerCase();
        const filtered = mentors.filter(m => (m.name + ' ' + m.expertise).toLowerCase().includes(q));
        renderMentors(filtered);
      });
    }

    renderMentors(mentors);

    document.addEventListener('click', e => {
      const reqBtn = e.target.closest('.btn-request');
      if(reqBtn){
        const id = reqBtn.getAttribute('data-id');
        const mentor = mentors.find(x=>x.id===id);
        if(!mentor) return;
        const message = prompt(`Write a short message to ${mentor.name} (intro + what you need)`,'Hi, I\'m a final-year student interested in mentorship around interviews and system design.');
        if(message && message.trim()){
          // save locally as a simulated request
          saveRequest(id, { mentor, message, timestamp: new Date().toISOString() });
          createNotification('Guidance requested — the mentor will be notified (simulated).', 'success');
        } else {
          createNotification('Request cancelled', 'error');
        }
      }

      const connectBtn = e.target.closest('.btn-connect');
      if(connectBtn){
        const id = connectBtn.getAttribute('data-id');
        const mentor = mentors.find(x=>x.id===id);
        if(!mentor) return;
        // open mailto as a simple connect action
        window.location.href = `mailto:${mentor.email}?subject=Request%20to%20connect%20on%20PlacementPro&body=Hi%20${encodeURIComponent(mentor.name)}%2C%0D%0A%0D%0AI%20found%20your%20profile%20on%20PlacementPro%20and%20would%20like%20to%20connect.`;
      }
    });
  }

  // init on DOM ready
  if(document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init); else init();

})();
