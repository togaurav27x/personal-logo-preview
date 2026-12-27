// NIET Greater Noida — site interactions
document.getElementById('year').textContent = new Date().getFullYear();

/* Mobile menu + dropdowns */
const menuBtn = document.getElementById('menuBtn');
const nav = document.getElementById('nav');
menuBtn.addEventListener('click', () => {
  const open = nav.classList.toggle('open');
  menuBtn.setAttribute('aria-expanded', open);
  menuBtn.textContent = open ? '✕' : '☰';
});
document.querySelectorAll('.has-drop > a').forEach(a => {
  a.addEventListener('click', e => {
    if (innerWidth <= 820) { e.preventDefault(); a.parentElement.classList.toggle('open'); }
  });
});

/* Notice ticker (duplicate for seamless loop) */
const ticker = document.getElementById('tickerTrack');
ticker.innerHTML += ticker.innerHTML;

/* Hero slider */
const slides = [...document.querySelectorAll('.hero-slide')];
const dotsWrap = document.getElementById('heroDots');
let current = 0, timer;
slides.forEach((_, i) => {
  const d = document.createElement('button');
  d.setAttribute('aria-label', 'Slide ' + (i + 1));
  d.addEventListener('click', () => { show(i); restart(); });
  dotsWrap.appendChild(d);
});
const dots = [...dotsWrap.children];
function show(i) {
  current = (i + slides.length) % slides.length;
  slides.forEach((s, j) => s.classList.toggle('active', j === current));
  dots.forEach((d, j) => d.classList.toggle('active', j === current));
}
function restart() { clearInterval(timer); timer = setInterval(() => show(current + 1), 5000); }
show(0); restart();

/* Animated counters */
const counterIO = new IntersectionObserver(entries => {
  entries.forEach(e => {
    if (!e.isIntersecting) return;
    const el = e.target, target = +el.dataset.target, t0 = performance.now();
    (function tick(t) {
      const p = Math.min((t - t0) / 1600, 1);
      el.textContent = Math.round(target * (1 - Math.pow(1 - p, 3))).toLocaleString('en-IN');
      if (p < 1) requestAnimationFrame(tick);
    })(t0);
    counterIO.unobserve(el);
  });
}, { threshold: .5 });
document.querySelectorAll('.counter').forEach(el => counterIO.observe(el));

/* Programs tabs */
const programs = {
  ug: [
    ['B.Tech — Computer Science & Engineering', 'Core CSE with AI, cloud, full-stack and industry labs from semester one.'],
    ['B.Tech — CSE (AI & Machine Learning)', 'Machine learning, deep learning, data engineering and intelligent systems.'],
    ['B.Tech — CSE (Data Science)', 'Statistics, big data, visualisation and analytics for data-driven careers.'],
    ['B.Tech — CSE (Cyber Security)', 'Network security, ethical hacking, forensics and secure systems design.'],
    ['B.Tech — Electronics & Communication', 'VLSI, embedded systems, IoT and communication technologies.'],
    ['B.Tech — Mechanical / Biotechnology', 'Core engineering and life-science programs with research and industry projects.'],
    ['BCA — Computer Applications', 'Programming, web development and placement training built into the degree.'],
    ['BBA — Business Administration', 'Marketing, finance and entrepreneurship foundations for future managers.'],
    ['B.Pharm — Pharmacy', 'Pharmaceutical sciences with modern laboratories and research exposure.'],
  ],
  pg: [
    ['M.Tech — Computer Science & Engineering', 'Advanced computing, research methodology and specialisation electives.'],
    ['M.Tech — Artificial Intelligence', 'Deep learning, NLP, computer vision and AI product engineering.'],
    ['M.Tech — VLSI Design', 'Chip design, verification and semiconductor industry readiness.'],
    ['MBA — Master of Business Administration', 'Marketing, Finance, HR and Business Analytics with corporate immersion.'],
    ['MBA — Innovation & Entrepreneurship', 'Venture development, startup incubation and founder-focused learning.'],
    ['MCA — Computer Applications', 'Advanced software development, cloud and data technologies.'],
  ],
  diploma: [
    ['Advanced Diploma in Automotive Mechatronics (ADAM)', 'Industry-designed diploma for automotive electronics and mechatronics careers.'],
    ['D.Pharm — Pharmacy', 'Diploma in pharmacy with practical training and hospital exposure.'],
    ['Minor Degree in AI & ML', 'Add AI/ML specialisation alongside your core engineering degree.'],
  ],
};
const grid = document.getElementById('programGrid');
function renderPrograms(key) {
  grid.innerHTML = programs[key].map(([title, desc]) => `
    <article class="program-card">
      <h3>${title}</h3><p>${desc}</p><a href="#admissions">Apply Now →</a>
    </article>`).join('');
}
document.querySelectorAll('.tab').forEach(tab => {
  tab.addEventListener('click', () => {
    document.querySelectorAll('.tab').forEach(t => t.classList.remove('active'));
    tab.classList.add('active');
    renderPrograms(tab.dataset.tab);
  });
});
renderPrograms('ug');
document.querySelectorAll('#programGrid .program-card').forEach((el, i) => {
  el.dataset.aos = ['fade-up','zoom-in','fade-up'][i % 3];
  el.classList.add('aos-animate');
});

/* Recruiter marquee */
const track = document.getElementById('marqueeTrack');
const logoFiles = Array.from({length: 12}, (_, i) => `assets/logos/plcment-${i + 1}.webp`);
[...logoFiles, ...logoFiles].forEach(src => {
  const img = document.createElement('img');
  img.src = src; img.alt = 'Recruiter logo'; img.loading = 'lazy';
  track.appendChild(img);
});

/* Notice board */
const notices = [
  ['Examination', 'First Sessional Examination Schedule for BCA & MCA 1st Semester (2026-27)'],
  ['Examination', 'Second Sessional Examination Schedule for B.Tech 7th Semester (2026-27)'],
  ['Results', 'Declaration of Result of Odd/Even Semester COP Exam'],
  ['Admissions', 'Admissions Open 2026 — Apply Online'],
  ['Scholarship', 'Post-Matric Scholarship Notice'],
  ['Sports', 'Registration Open for AKTU Zonal Sports Trials'],
  ['Notice', 'Mandatory Institute Identity Card'],
  ['Convocation', 'Convocation 2025 — Registration & Schedule'],
  ['Training', 'Trainings for 2026 Passing Out Students'],
  ['Admissions', 'Counselling 2026 — Admission Help Desk'],
];
document.getElementById('noticeList').innerHTML =
  notices.map(([tag, text]) => `<li><span>${text}</span><small>${tag}</small></li>`).join('');

/* Student stories carousel */
const stories = [
  { quote: 'The placement cell gave us numerous opportunities and helped us prepare at every step — from DSA training to mock interviews. Faculty and infrastructure made the journey smooth.',
    name: 'Placement Achiever', role: 'B.Tech, Computer Science' },
  { quote: 'My four years here were full of learning and grooming. The teachers and the training & placement department supported me throughout, and I am grateful for the lifelong connections I made.',
    name: 'Alumni Voice', role: 'B.Tech, Electronics & Communication' },
  { quote: 'Studying here was a wonderful experience. The environment helped me grow academically and personally, and the placement training prepared me for real interviews.',
    name: 'Management Graduate', role: 'MBA' },
  { quote: 'The structured placement process — skill development, industry interaction and mentorship — prepared me well for the job market and my first role.',
    name: 'Recent Graduate', role: 'B.Tech, Information Technology' },
  { quote: 'Being a student here, I never doubted my placement. The department worked hard to ensure every student gets placed in a reputed organisation.',
    name: 'Campus Placed', role: 'MCA' },
];
const card = document.getElementById('testimonialCard');
const storyDots = document.getElementById('storyDots');
let storyIdx = 0, storyTimer;
stories.forEach((_, i) => {
  const d = document.createElement('button');
  d.setAttribute('aria-label', 'Story ' + (i + 1));
  d.addEventListener('click', () => { showStory(i); restartStory(); });
  storyDots.appendChild(d);
});
function showStory(i) {
  storyIdx = (i + stories.length) % stories.length;
  const s = stories[storyIdx];
  card.innerHTML = `<p class="quote">“${s.quote}”</p>
    <div class="who"><strong>${s.name}</strong><small>${s.role}</small></div>`;
  [...storyDots.children].forEach((d, j) => d.classList.toggle('active', j === storyIdx));
}
function restartStory() { clearInterval(storyTimer); storyTimer = setInterval(() => showStory(storyIdx + 1), 6000); }
document.getElementById('prevStory').addEventListener('click', () => { showStory(storyIdx - 1); restartStory(); });
document.getElementById('nextStory').addEventListener('click', () => { showStory(storyIdx + 1); restartStory(); });
showStory(0); restartStory();

/* FAQ accordion */
const faqs = [
  ['Why should students choose NIET Greater Noida?',
   'NIET offers strong placements, modern labs, global exposure, innovation-driven learning and industry-focused programs for future-ready careers.'],
  ['Which courses are available at NIET Greater Noida?',
   'B.Tech, MBA, MCA, BBA, BCA, Pharmacy, Biotechnology, Cyber Security and integrated programs with practical learning.'],
  ['Does NIET provide placement opportunities?',
   'Yes — placement training, internships, industry interaction and recruitment opportunities with leading companies across sectors.'],
  ['Is NIET affiliated with AKTU?',
   'Yes, NIET Greater Noida is affiliated with AKTU and follows the official counselling and admission process for various programs.'],
  ["What makes NIET's learning approach unique?",
   'Practical learning, innovation labs, industry projects, skill development and mentorship that prepare students for careers.'],
];
const faqList = document.getElementById('faqList');
faqs.forEach(([q, a]) => {
  const item = document.createElement('div');
  item.className = 'faq-item';
  item.innerHTML = `<button class="faq-q">${q}<span>+</span></button>
    <div class="faq-a"><p>${a}</p></div>`;
  item.querySelector('.faq-q').addEventListener('click', () => {
    const open = item.classList.contains('open');
    faqList.querySelectorAll('.faq-item').forEach(i => {
      i.classList.remove('open'); i.querySelector('.faq-a').style.maxHeight = null;
    });
    if (!open) {
      item.classList.add('open');
      const body = item.querySelector('.faq-a');
      body.style.maxHeight = body.scrollHeight + 'px';
    }
  });
  faqList.appendChild(item);
});

/* Scroll reveal + AOS-style animations (same as reference: fade-up/right/left, zoom-in, flip-up) */
const aosVariants = ['fade-up', 'zoom-in', 'fade-right', 'fade-left', 'zoom-in-up', 'flip-up'];
document.querySelectorAll(
  '.program-card, .institute-card, .campus-card, .news-card, .p-card, .accred-grid > div, .about-points > div, .happening-list article'
).forEach((el, i) => { if (!el.dataset.aos) el.dataset.aos = aosVariants[i % aosVariants.length]; });
document.querySelectorAll('.section-head').forEach(el => { el.dataset.aos = 'fade-up'; });
const revealIO = new IntersectionObserver(entries => {
  entries.forEach(e => {
    if (!e.isIntersecting) return;
    e.target.classList.add('visible', 'aos-animate');
    revealIO.unobserve(e.target);
  });
}, { threshold: .12, rootMargin: '0px 0px -40px 0px' });
document.querySelectorAll('.reveal, [data-aos]').forEach(el => revealIO.observe(el));

/* Enquiry form */
document.getElementById('enquiryForm').addEventListener('submit', e => {
  e.preventDefault();
  const form = e.target, msg = document.getElementById('formMsg');
  const name = form.name.value.trim(), email = form.email.value.trim(),
        phone = form.phone.value.replace(/\D/g, ''), program = form.program.value;
  if (!name || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) || phone.length < 10 || !program) {
    msg.textContent = 'Please fill your name, a valid email, 10-digit mobile and program.';
    msg.className = 'form-msg err'; return;
  }
  msg.textContent = `Thank you, ${name.split(' ')[0]}! Your enquiry for ${program} is recorded. Our counsellors will call you soon.`;
  msg.className = 'form-msg ok';
  form.reset();
});

/* Back to top */
const toTop = document.getElementById('toTop');
addEventListener('scroll', () => toTop.classList.toggle('show', scrollY > 600));
toTop.addEventListener('click', () => scrollTo({ top: 0, behavior: 'smooth' }));
