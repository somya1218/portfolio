const polish = document.createElement('link');
polish.rel = 'stylesheet';
polish.href = location.pathname.includes('/projects/') ? '../polish.css' : 'polish.css';
document.head.appendChild(polish);

const nav = document.querySelector('.nav-links');
document.querySelector('.menu')?.addEventListener('click', () => nav.classList.toggle('open'));
document.querySelectorAll('.nav-links a').forEach((link) => link.addEventListener('click', () => nav.classList.remove('open')));

const reduceMotion = matchMedia('(prefers-reduced-motion: reduce)').matches;
const observer = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (entry.isIntersecting) {
      entry.target.classList.add('visible');
      observer.unobserve(entry.target);
    }
  });
}, { threshold: 0.12 });
document.querySelectorAll('.reveal,.card,.timeline article').forEach((element) => {
  element.classList.add('reveal');
  observer.observe(element);
});

if (!reduceMotion && matchMedia('(pointer:fine)').matches) {
  const tilt = (element, range) => {
    element.addEventListener('mousemove', (event) => {
      const bounds = element.getBoundingClientRect();
      const x = (event.clientX - bounds.left) / bounds.width - 0.5;
      const y = (event.clientY - bounds.top) / bounds.height - 0.5;
      element.style.transform = `perspective(1000px) rotateX(${y * -range}deg) rotateY(${x * range}deg) translateZ(8px)`;
    });
    element.addEventListener('mouseleave', () => { element.style.transform = ''; });
  };
  document.querySelectorAll('.card').forEach((card) => tilt(card, 5));
  const stage = document.querySelector('.three-d-stage');
  if (stage) {
    stage.addEventListener('mousemove', (event) => {
      const bounds = stage.getBoundingClientRect();
      const x = (event.clientX - bounds.left) / bounds.width - 0.5;
      const y = (event.clientY - bounds.top) / bounds.height - 0.5;
      stage.style.transform = `rotateX(${y * -7}deg) rotateY(${x * 10}deg)`;
    });
    stage.addEventListener('mouseleave', () => { stage.style.transform = ''; });
  }
}

if (location.pathname.includes('/projects/')) {
  const projectAside = document.querySelector('.detail-grid aside');
  if (projectAside) {
    const github = document.createElement('a');
    github.className = 'button';
    github.href = 'https://github.com/somya1218';
    github.target = '_blank';
    github.rel = 'noopener';
    github.textContent = 'View GitHub profile ↗';
    projectAside.insertBefore(github, projectAside.lastElementChild);
  }
}

if (location.pathname.endsWith('/index.html') || location.pathname.endsWith('/somya-portfolio/')) {
  const positioning = document.createElement('link');
  positioning.rel = 'stylesheet';
  positioning.href = 'positioning.css';
  document.head.appendChild(positioning);
  const heroTitle = document.querySelector('.hero h1');
  const heroLead = document.querySelector('.hero .lead');
  const heroEyebrow = document.querySelector('.hero .eyebrow');
  if (heroTitle) heroTitle.innerHTML = 'Building <em>AI systems</em> that move work forward.';
  if (heroLead) heroLead.textContent = 'AI Engineer focused on Python, LLM-powered applications, and practical machine learning systems.';
  if (heroEyebrow) heroEyebrow.textContent = 'AI Engineer · Python · LLM applications · Machine learning';
  const actions = document.querySelector('.hero-actions');
  if (actions && !actions.querySelector('[data-linkedin]')) {
    const linkedin = document.createElement('a');
    linkedin.className = 'button';
    linkedin.dataset.linkedin = 'true';
    linkedin.href = 'https://www.linkedin.com/in/somya-jain-aa04b524b/';
    linkedin.target = '_blank';
    linkedin.rel = 'noopener';
    linkedin.textContent = 'LinkedIn profile ↗';
    actions.appendChild(linkedin);
  }
  const hero = document.querySelector('.hero-centered');
  if (hero && !document.querySelector('.proof-strip')) {
    hero.insertAdjacentHTML('afterend', '<div class="proof-strip reveal"><div class="proof"><strong>05</strong><span>End-to-end projects</span></div><div class="proof"><strong>02</strong><span>Live applications</span></div><div class="proof"><strong>Open</strong><span>To data & AI roles</span></div></div>');
    const proof = document.querySelector('.proof-strip');
    proof.classList.add('reveal');
    observer.observe(proof);
  }
  const sectionTitle = document.querySelector('.depth-section h2');
  if (sectionTitle) sectionTitle.textContent = 'One project leads. The rest prove range.';
  const projectCards = document.querySelectorAll('.depth-section .project-card');
  const flagship = projectCards[0];
  if (flagship) {
    flagship.classList.add('featured-project');
    const description = flagship.querySelector('p');
    const arrow = flagship.querySelector('.arrow');
    if (description) description.textContent = 'An LLM-powered job research and outreach engine that processes companies individually or from CSV, scores resume fit against hiring signals, and drafts personalized outreach.';
    if (arrow) arrow.textContent = 'Explore the engineering case study ↗';
  }
  const toolkit = document.querySelector('.two-col .tags');
  if (toolkit) toolkit.innerHTML = '<span class="tag">Python</span><span class="tag">LLM APIs</span><span class="tag">FastAPI</span><span class="tag">Machine Learning</span><span class="tag">SQL</span><span class="tag">Pandas</span><span class="tag">Scikit-learn</span><span class="tag">Docker</span><span class="skill-label">Analytics toolkit: Power BI · Tableau · Plotly · Streamlit</span>';
  const learningSignal = document.querySelectorAll('.signal')[1];
  if (learningSignal) {
    learningSignal.querySelector('h3').textContent = 'Learn → build → improve';
    learningSignal.querySelector('p').textContent = 'I use fundamentals as a starting point, then test them in real applications—from data preparation and scoring to APIs, deployment, and dashboards.';
  }
}

document.querySelector('[data-formspree]')?.addEventListener('submit', async (event) => {
  event.preventDefault();
  const form = event.currentTarget;
  const button = form.querySelector('button[type="submit"]');
  const note = form.querySelector('.form-note');
  button.disabled = true;
  button.textContent = 'Sending…';
  note.textContent = 'Sending your message…';
  try {
    const response = await fetch(form.action, { method: 'POST', body: new FormData(form), headers: { Accept: 'application/json' } });
    if (!response.ok) throw new Error('Submission failed');
    form.reset();
    note.textContent = 'Thank you — your message has been sent successfully.';
    note.style.color = '#ffd092';
  } catch (error) {
    note.textContent = 'Sorry, the message could not be sent. Please email Somya directly.';
    note.style.color = '#ffb4a2';
  } finally {
    button.disabled = false;
    button.textContent = 'Send message →';
  }
});
