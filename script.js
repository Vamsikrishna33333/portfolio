
document.addEventListener('DOMContentLoaded', () => {
  // YEAR
  const yearEl = document.getElementById('year');
  if (yearEl) yearEl.textContent = new Date().getFullYear();

  // THEME
  const themeToggle = document.getElementById('themeToggle');
  const body = document.body;
  const saved = localStorage.getItem('pref-theme');
  if (saved === 'dark') body.classList.add('theme-dark');
  updateThemeUI();
  themeToggle?.addEventListener('click', () => {
    body.classList.toggle('theme-dark');
    localStorage.setItem('pref-theme', body.classList.contains('theme-dark') ? 'dark' : 'light');
    updateThemeUI();
  });
  function updateThemeUI() {
    const isDark = body.classList.contains('theme-dark');
    themeToggle.setAttribute('aria-pressed', String(isDark));
    themeToggle.textContent = isDark ? '🌙' : '☀️';
  }

  // ROTATING ROLES
  const roles = ['AI','Machine Learning','Data Science','Product Management'];
  let idx = 0;
  const roleEl = document.getElementById('rotatingRole');
  setInterval(()=> {
    idx = (idx + 1) % roles.length;
    if(roleEl){
      roleEl.style.opacity = 0;
      setTimeout(()=> { roleEl.textContent = roles[idx]; roleEl.style.opacity = 1; }, 260);
    }
  }, 2600);

  // SCROLL: header scrolled + reveal + active nav
  const header = document.querySelector('.site-header');
  const navLinks = document.querySelectorAll('.main-nav a');
  const sections = Array.from(navLinks).map(a => document.querySelector(a.getAttribute('href')));
  function onScroll(){
    header.classList.toggle('scrolled', window.scrollY > 80);
    // active nav
    let active = -1;
    sections.forEach((s, i) => { if(!s) return; if(s.getBoundingClientRect().top <= window.innerHeight * 0.35) active = i; });
    navLinks.forEach((a,i) => a.classList.toggle('active', i === active));
    // reveal
    document.querySelectorAll('.reveal').forEach(el => {
      if(el.classList.contains('visible')) return;
      if(el.getBoundingClientRect().top < window.innerHeight - 110) el.classList.add('visible');
    });
  }
  onScroll();
  window.addEventListener('scroll', onScroll, {passive:true});

  // HERO PARTICLES 
  (function heroParticles(){
    const canvas = document.getElementById('heroParticles');
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    const DPR = window.devicePixelRatio || 1;
    function resize() {
      canvas.width = canvas.clientWidth * DPR;
      canvas.height = canvas.clientHeight * DPR;
      ctx.setTransform(DPR,0,0,DPR,0,0);
    }
    resize(); window.addEventListener('resize', resize);
    const W = () => canvas.clientWidth, H = () => canvas.clientHeight;
    const particles = [];
    for(let i=0;i<60;i++){
      particles.push({x:Math.random()*W(),y:Math.random()*H(),vx:(Math.random()-0.5)*0.5,vy:(Math.random()-0.5)*0.5,size:Math.random()*4+1,hue:150+Math.random()*180});
    }
    function draw(){
      ctx.clearRect(0,0,W(),H());
      particles.forEach(p=>{
        p.x += p.vx; p.y += p.vy;
        if(p.x < -20) p.x = W()+20; if(p.x > W()+20) p.x = -20;
        if(p.y < -20) p.y = H()+20; if(p.y > H()+20) p.y = -20;
        ctx.beginPath(); ctx.fillStyle = `hsla(${p.hue},70%,60%,0.08)`; ctx.arc(p.x,p.y,p.size,0,Math.PI*2); ctx.fill();
      });
      requestAnimationFrame(draw);
    }
    draw();
  })();

  // SKILL BARS: add .fill & animate 
  const skillBars = Array.from(document.querySelectorAll('.progress'));
  skillBars.forEach((bar, i) => {
    const val = parseInt(bar.dataset.value || 0, 10);
    const fill = document.createElement('div'); fill.className = 'fill'; bar.appendChild(fill);
    bar.classList.add('pulse');
    const delay = 500 + i * 220;
    setTimeout(()=> { bar.classList.remove('pulse'); fill.style.width = val + '%'; }, delay + 600);
  });

  // initial reveal
  document.querySelectorAll('.reveal').forEach(el => { if(el.getBoundingClientRect().top < window.innerHeight - 60) el.classList.add('visible'); });

  // nav mobile toggle
  const navToggle = document.getElementById('navToggle');
  const mainNav = document.getElementById('mainNav');
  navToggle?.addEventListener('click', ()=> {
    const expanded = navToggle.getAttribute('aria-expanded') === 'true';
    navToggle.setAttribute('aria-expanded', String(!expanded));
    mainNav.classList.toggle('open', !expanded);

  });

  // quick intro dialog
  const openIntro = document.getElementById('openIntro');
  const introDialog = document.getElementById('introDialog');
  const closeIntro = document.getElementById('closeIntro');
  openIntro?.addEventListener('click', ()=> { if(typeof introDialog.showModal === 'function') introDialog.showModal(); else alert('Quick intro'); });
  closeIntro?.addEventListener('click', ()=> introDialog.close());

  // CONTACT: form handling
  const form = document.getElementById('contactForm');
  const range = form?.querySelector('input[type="range"][name="budget"]');
  const output = form?.querySelector('output[name="budgetOutput"]');
  if(range && output){ const update=(e)=>output.textContent=`₹${Number(e.target.value).toLocaleString()}`; range.addEventListener('input', update); update({target:range}); }
  if(form){
    form.addEventListener('submit', e => {
      e.preventDefault();
      if(!form.checkValidity()){ form.reportValidity(); return; }
      const data = Object.fromEntries(new FormData(form).entries());
      console.log('Contact', data);
      alert(`Thanks ${data.name || 'there'} — message received. I'll reach out to ${data.email || 'you'} soon.`);
      form.reset(); if(range && output) output.textContent = `₹${Number(range.value).toLocaleString()}`;
    });
  }

  //  Project Modal Data
  const projectData = {
    "Image Inpainting Model": {
      title: "Image Inpainting",
      img: "images/project-inpainting.jpg.png",
      desc: "Deep perceptual reconstruction using partial convolutions and UNet architecture for intelligent image restoration.",
      tech: ["PyTorch", "Computer Vision", "Deep Learning", "Image Repair", "UNet"]
    },
    "NLP Text Summarizer": {
      title: "Text Summarizer",
      img: "images/project-summarizer.jpg.png",
      desc: "Extractive and abstractive summarization pipelines with demo API for automated text condensation.",
      tech: ["NLP", "Transformers", "Flask", "API Development"]
    },
    "Quora Question-Pair AI": {
      title: "Quora Similarity",
      img: "images/project-quora.jpg.png",
      desc: "Binary classification using semantic embeddings to detect duplicate questions with high accuracy.",
      tech: ["Siamese NN", "Sentence-BERT", "Machine Learning", "NLP"]
    },
    "Movie Recommendation": {
      title: "Movie Recommendation",
      img: "images/project-movie.jpg.png",
      desc: "Content-based filtering system using TF-IDF and cosine similarity for personalized recommendations.",
      tech: ["Python", "Pandas", "Cosine Similarity", "Content Filtering"]
    },
    "AI Training Scenarios": {
      title: "AI Training",
      img: "images/project-rl.jpg.png",
      desc: "Reinforcement learning agent training with PPO algorithm and scenario diversity for robust policy learning.",
      tech: ["Reinforcement Learning", "OpenAI Gym", "PPO", "VizDoom"]
    }
  };

  const modal = document.getElementById("projectModal");
  const closeBtn = document.getElementById("closeModal");

  //  Tilt + Glow Effect + Modal Click Handler
  document.querySelectorAll(".project-card").forEach(card => {
    const glow = card.querySelector(".glow");
    
    // Mouse move handler for tilt and glow
    function handleMove(e) {
      const rect = card.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;
      
      // Apply glow origin
      if (glow) {
        glow.style.setProperty("--mx", `${(x/rect.width)*100}%`);
        glow.style.setProperty("--my", `${(y/rect.height)*100}%`);
      }
      
      // Tilt transform
      const tiltX = ((y / rect.height) - 0.5) * 12;
      const tiltY = ((x / rect.width) - 0.5) * -12;
      card.style.transform = `translateY(-8px) rotateX(${tiltX}deg) rotateY(${tiltY}deg)`;
    }

    card.addEventListener("mousemove", handleMove);
    
    card.addEventListener("mouseleave", () => {
      card.style.transform = "translateY(0)";
      if (glow) glow.style.opacity = "0";
    });

    // Particle burst on hover
    card.addEventListener('mouseenter', ()=> { particleBurst(card, 14); });

    // Click handler for modal
    card.addEventListener("click", () => {
      const key = card.dataset.title;
      const data = projectData[key];

      if (data && modal) {
        document.getElementById("modalTitle").innerText = data.title;
        document.getElementById("modalImage").src = data.img;
        document.getElementById("modalImage").alt = data.title;
        document.getElementById("modalDesc").innerText = data.desc;
        document.getElementById("modalTech").innerHTML = "<strong>Technologies:</strong> " + data.tech.join(" · ");

        modal.showModal();
      }
    });
  });

  // Particle burst effect
  function particleBurst(container, count=14){
    const cvs = document.createElement('canvas'); 
    cvs.className = 'particles-overlay';
    cvs.style.position = 'absolute';
    cvs.style.inset = '0';
    cvs.style.pointerEvents = 'none';
    cvs.style.zIndex = '10';
    cvs.width = container.clientWidth; 
    cvs.height = container.clientHeight; 
    container.appendChild(cvs);
    const ctx = cvs.getContext('2d');
    const parts = [];
    for(let i=0;i<count;i++){
      const angle = Math.random()*Math.PI*2;
      const speed = Math.random()*3 + 0.6;
      parts.push({
        x:Math.random()*cvs.width,
        y:Math.random()*cvs.height,
        vx:Math.cos(angle)*speed,
        vy:Math.sin(angle)*speed,
        r:Math.random()*3+1,
        hue:160+Math.random()*200,
        life:60+Math.random()*40
      });
    }
    let t=0;
    function frame(){
      ctx.clearRect(0,0,cvs.width,cvs.height);
      parts.forEach(p=>{ 
        p.x+=p.vx; 
        p.y+=p.vy; 
        p.life--; 
        ctx.beginPath(); 
        ctx.fillStyle = `hsla(${p.hue},70%,60%,${Math.max(0,p.life/80)})`; 
        ctx.arc(p.x,p.y,p.r,0,Math.PI*2); 
        ctx.fill(); 
      });
      t++; 
      if(t<80) requestAnimationFrame(frame); 
      else cvs.remove();
    }
    frame();
  }

  // Close modal handlers
  if (closeBtn) {
    closeBtn.onclick = () => modal.close();
  }

  // Close modal on backdrop click
  if (modal) {
    modal.addEventListener('click', (e) => {
      const rect = modal.getBoundingClientRect();
      if (
        e.clientX < rect.left ||
        e.clientX > rect.right ||
        e.clientY < rect.top ||
        e.clientY > rect.bottom
      ) {
        modal.close();
      }
    });
  }

  // Esc closes modals
  document.addEventListener('keydown', ev => {
    if (ev.key === 'Escape') {
      if (modal && modal.open) modal.close();
      if (introDialog && introDialog.open) introDialog.close();
    }
  });
});
