/* ===================================================================== */
/* TAILWIND CONFIGURATION                                                */
/* ===================================================================== */
tailwind.config = {
  theme: {
    extend: {
      fontFamily: {
        sans: ['Inter', 'sans-serif'],
        display: ['Plus Jakarta Sans', 'sans-serif'],
      },
      colors: {
        forest: {
          950: '#0D241B',
          900: '#1B4332',
          800: '#23533E',
          700: '#2D6A4F',
          600: '#40916C',
          100: '#D8F3DC',
          50: '#F0FDF4',
        },
        amber: {
          600: '#D97706',
          500: '#F59E0B',
          400: '#FBBF24',
          100: '#FEF3C7',
          50: '#FFFBEB',
        },
        cream: '#FAF9F6',
      }
    }
  }
};

/* ===================================================================== */
/* PITCH DECK DATA & INTERACTIVE MODULES                                 */
/* ===================================================================== */
document.addEventListener('DOMContentLoaded', () => {
  // 1. Navbar Background Transition on Scroll
  const navbar = document.getElementById('navbar');
  function handleNavbarScroll() {
    if (!navbar) return;
    if (window.scrollY > 40) {
      navbar.classList.add('navbar-scrolled');
    } else {
      navbar.classList.remove('navbar-scrolled');
    }
  }
  window.addEventListener('scroll', handleNavbarScroll);
  handleNavbarScroll();

  // 2. Mobile Menu Toggle
  const mobileMenuBtn = document.getElementById('mobile-menu-btn');
  const mobileMenu = document.getElementById('mobile-menu');
  const openIcon = document.getElementById('menu-icon-open');
  const closeIcon = document.getElementById('menu-icon-close');

  if (mobileMenuBtn && mobileMenu) {
    mobileMenuBtn.addEventListener('click', () => {
      mobileMenu.classList.toggle('hidden');
      openIcon.classList.toggle('hidden');
      closeIcon.classList.toggle('hidden');
    });

    document.querySelectorAll('.mobile-nav-link').forEach((link) => {
      link.addEventListener('click', () => {
        mobileMenu.classList.add('hidden');
        openIcon.classList.remove('hidden');
        closeIcon.classList.add('hidden');
      });
    });
  }

  // 3. Full-Screen Auto-Advancing Hero Slideshow Logic
  const slides = document.querySelectorAll('.hero-slide');
  const dots = document.querySelectorAll('.hero-dot');
  const prevBtn = document.getElementById('hero-prev');
  const nextBtn = document.getElementById('hero-next');
  const slideCounter = document.getElementById('slide-counter');
  const slideCaption = document.getElementById('slide-caption');

  const slideCaptions = [
    'Fresh Produce & High-Yield Crop Production',
    'Commercial Cattle & Livestock Agribusiness Support',
    'Precision Drip Irrigation & Solar Water Pumping',
    'High-Germination Seedling Trays & Nursery Solutions',
    'Long-Term Farmer Partnerships & Community Growth'
  ];

  let currentIndex = 0;

  function updateSlideshow(index) {
    if (!slides.length) return;
    currentIndex = ((index % slides.length) + slides.length) % slides.length;

    slides.forEach((slide, i) => {
      if (i === currentIndex) {
        slide.classList.remove('opacity-0', 'pointer-events-none');
        slide.classList.add('opacity-100', 'active-slide');
      } else {
        slide.classList.remove('opacity-100', 'active-slide');
        slide.classList.add('opacity-0', 'pointer-events-none');
      }
    });

    dots.forEach((dot, i) => {
      if (i === currentIndex) {
        dot.classList.remove('w-2.5', 'bg-white/40');
        dot.classList.add('w-8', 'bg-amber-400');
      } else {
        dot.classList.remove('w-8', 'bg-amber-400');
        dot.classList.add('w-2.5', 'bg-white/40');
      }
    });

    if (slideCounter) {
      slideCounter.textContent = `0${currentIndex + 1} / 0${slides.length}`;
    }
    if (slideCaption) {
      slideCaption.textContent = slideCaptions[currentIndex];
    }
  }

  updateSlideshow(0);

  setInterval(() => {
    updateSlideshow(currentIndex + 1);
  }, 4000);

  if (nextBtn) {
    nextBtn.addEventListener('click', () => updateSlideshow(currentIndex + 1));
  }
  if (prevBtn) {
    prevBtn.addEventListener('click', () => updateSlideshow(currentIndex - 1));
  }
  dots.forEach((dot, i) => {
    dot.addEventListener('click', () => updateSlideshow(i));
  });

  // 4. Products & Services (10 Offerings with Category Filter)
  const products = [
    { name: 'Seedling Trays & Nursery Equipment', cat: 'equipment', tag: 'Nursery', desc: 'Durable multi-cell trays for uniform germination and healthy transplants.' },
    { name: 'Drip Irrigation Systems', cat: 'irrigation', tag: 'Water Tech', desc: 'Precision root-zone watering that saves water and boosts crop yields.' },
    { name: 'Solar Water Pumping Systems', cat: 'irrigation', tag: 'Solar Energy', desc: 'Zero-fuel solar pumps for reliable off-grid farm water supply.' },
    { name: 'Onion Planting Equipment & Planters', cat: 'equipment', tag: 'Mechanisation', desc: 'Precision planters engineered to reduce labour costs and speed up sowing.' },
    { name: 'Agricultural Machinery & Equipment', cat: 'equipment', tag: 'Machinery', desc: 'Practical, durable farm machinery tailored for small and commercial farms.' },
    { name: 'Fertilizers & Other Farm Inputs', cat: 'inputs', tag: 'Inputs', desc: 'Quality crop nutrition and essential inputs for optimal soil productivity.' },
    { name: 'Water Storage & Water Solutions', cat: 'irrigation', tag: 'Water Tech', desc: 'Complete water storage tanks and distribution infrastructure for farms.' },
    { name: 'Installation & Technical Support', cat: 'services', tag: 'Technical', desc: 'On-site system installation, maintenance, and hands-on technical servicing.' },
    { name: 'Agricultural Advisory & Farmer Support', cat: 'services', tag: 'Advisory', desc: 'Practical agronomy guidance and training to maximize farm profitability.' },
    { name: 'Supply & Distribution of Agri-Products', cat: 'inputs', tag: 'Logistics', desc: 'Reliable sourcing and timely delivery of inputs and equipment across Zambia.' }
  ];

  const productsGrid = document.getElementById('products-grid');
  const filterBtns = document.querySelectorAll('.filter-btn');

  function renderProducts(filter = 'all') {
    if (!productsGrid) return;
    const filtered = filter === 'all' ? products : products.filter((p) => p.cat === filter);
    productsGrid.innerHTML = filtered.map((item, idx) => `
      <div class="bg-cream rounded-2xl p-5 border border-slate-200/90 hover:border-forest-700 hover:shadow-md transition-all flex flex-col justify-between">
        <div>
          <div class="flex items-center justify-between mb-3">
            <span class="text-[11px] font-bold uppercase tracking-wider px-2.5 py-1 rounded-lg bg-forest-100 text-forest-900">${item.tag}</span>
            <span class="text-xs font-mono text-slate-400">0${idx + 1}</span>
          </div>
          <h3 class="font-display font-bold text-base text-forest-900 leading-snug">${item.name}</h3>
          <p class="text-xs text-slate-600 mt-2 leading-relaxed">${item.desc}</p>
        </div>
        <a href="#contact" class="mt-4 inline-flex items-center text-xs font-bold text-forest-700 hover:text-amber-600 transition-colors">
          Request Quote →
        </a>
      </div>
    `).join('');
  }

  filterBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      filterBtns.forEach((b) => {
        b.classList.remove('bg-forest-900', 'text-white', 'shadow-sm');
        b.classList.add('bg-slate-100', 'text-slate-700');
      });
      btn.classList.remove('bg-slate-100', 'text-slate-700');
      btn.classList.add('bg-forest-900', 'text-white', 'shadow-sm');
      renderProducts(btn.getAttribute('data-filter'));
    });
  });
  renderProducts('all');

  // 5. Projects Completed Interactive Showcase (5 Milestones)
  const projects = [
    {
      title: 'Supply of Seedling Trays for Nursery & Crop Production',
      desc: 'Delivered durable multi-cell propagation trays enabling farmers to achieve uniform germination, stronger root systems, and higher transplant survival rates.',
      impact: 'Impact: Higher Seedling Survival & Uniform Growth',
      img: 'images/Tray.jpeg'
    },
    {
      title: 'Supply & Installation of Drip Irrigation Systems',
      desc: 'Engineered and installed water-efficient drip irrigation networks tailored to local field layouts, enabling year-round horticulture production.',
      impact: 'Impact: Up to 50% Water Savings & Year-Round Cropping',
      img: 'images/17.jpg'
    },
    {
      title: 'Supply of Solar Water Pumps for Agricultural Irrigation',
      desc: 'Deployed solar-powered water pumping units that eliminate recurring diesel and electricity expenses for smallholder and emerging farms.',
      impact: 'Impact: Zero Fuel Operating Costs & Reliable Water Access',
      img: 'images/solar.jpeg'
    },
    {
      title: 'Supply of Onion Planters to Improve Planting Efficiency',
      desc: 'Introduced precision onion planters that dramatically reduce manual labour bottlenecks and ensure accurate row and plant spacing.',
      impact: 'Impact: Faster Planting Cycles & Reduced Labour Overhead',
      img: 'images/onion-planter.jpeg'
    },
    {
      title: 'Supply of Custom Agricultural Inputs & Equipment',
      desc: 'Fulfilled tailored equipment, fertilizer, and farm input orders matched to specific customer crop plans and local soil conditions.',
      impact: 'Impact: End-to-End Farm Readiness & Customer Retention',
      img: 'images/14.jpg'
    }
  ];

  let activeProject = 0;
  const projImg = document.getElementById('proj-image');
  const projBadge = document.getElementById('proj-badge');
  const projTitle = document.getElementById('proj-title');
  const projDesc = document.getElementById('proj-desc');
  const projImpact = document.getElementById('proj-impact');
  const projStep = document.getElementById('proj-step');
  const milestonesList = document.getElementById('project-milestones-list');

  function renderProjects(index) {
    activeProject = ((index % projects.length) + projects.length) % projects.length;
    const p = projects[activeProject];

    if (projImg) projImg.src = p.img;
    if (projBadge) projBadge.textContent = `Project Milestone 0${activeProject + 1}`;
    if (projTitle) projTitle.textContent = p.title;
    if (projDesc) projDesc.textContent = p.desc;
    if (projImpact) projImpact.textContent = p.impact;
    if (projStep) projStep.textContent = `${activeProject + 1} / ${projects.length}`;

    if (milestonesList) {
      milestonesList.innerHTML = projects.map((item, idx) => `
        <button type="button" data-proj="${idx}" class="proj-selector text-left p-4 sm:p-5 rounded-2xl border transition-all flex items-start gap-4 ${
          idx === activeProject
            ? 'bg-forest-800 border-amber-400 shadow-lg'
            : 'bg-forest-900/50 border-white/10 hover:bg-forest-900 hover:border-white/25'
        }">
          <span class="w-8 h-8 rounded-xl shrink-0 flex items-center justify-center font-display font-extrabold text-sm ${
            idx === activeProject ? 'bg-amber-400 text-forest-950' : 'bg-white/10 text-amber-300'
          }">
            0${idx + 1}
          </span>
          <div>
            <h4 class="font-display font-bold text-sm sm:text-base text-white">${item.title}</h4>
            <p class="text-xs text-slate-300 mt-1 line-clamp-1">${item.impact}</p>
          </div>
        </button>
      `).join('');

      document.querySelectorAll('.proj-selector').forEach((btn) => {
        btn.addEventListener('click', () => {
          renderProjects(parseInt(btn.getAttribute('data-proj'), 10));
        });
      });
    }
  }

  const projPrev = document.getElementById('proj-prev');
  const projNext = document.getElementById('proj-next');
  if (projPrev) projPrev.addEventListener('click', () => renderProjects(activeProject - 1));
  if (projNext) projNext.addEventListener('click', () => renderProjects(activeProject + 1));
  renderProjects(0);

  // 6. Filterable Media Gallery + Lightbox Preview
  const galleryItems = [
    {
      title: 'Fresh Harvested Produce & Vegetables',
      category: 'crops',
      label: 'Crops & Nurseries',
      desc: 'Quality horticultural produce supported by improved inputs and farming practices.',
      img: 'images/fresh-and-harvest.jpeg'
    },
    {
      title: 'Nursery Trays & Young Plant Propagation',
      category: 'crops',
      label: 'Crops & Nurseries',
      desc: 'Seedling trays and nursery solutions engineered for uniform crop establishment.',
      img: 'images/Tray.jpeg'
    },
    {
      title: 'Open-Field Crop Rows & Soil Preparation',
      category: 'crops',
      label: 'Crops & Nurseries',
      desc: 'Structured field cultivation for higher yields and efficient farm management.',
      img: 'images/crop.jpg'
    },
    {
      title: 'Solar Energy & Pumping Solutions',
      category: 'irrigation',
      label: 'Irrigation & Solar',
      desc: 'Solar-powered water solutions reducing fuel costs across agricultural operations.',
      img: 'images/solar.jpeg'
    },
    {
      title: 'Water-Smart Irrigation & Field Care',
      category: 'irrigation',
      label: 'Irrigation & Solar',
      desc: 'Drip irrigation and water storage systems for reliable moisture management.',
      img: 'images/solar.jpeg'
    },
    {
      title: 'Livestock & Pasture Management',
      category: 'livestock',
      label: 'Livestock & Partnerships',
      desc: 'Supporting productive livestock and integrated agribusiness stakeholders.',
      img: 'images/cattle-eartage.jpeg'
    },
    {
      title: 'Farmer Collaboration & Field Advisory',
      category: 'livestock',
      label: 'Livestock & Partnerships',
      desc: 'Working directly with farmers, cooperatives, and development partners.',
      img: 'images/1.jpg'
    },
    {
      title: 'Mechanisation & Modern Farm Equipment',
      category: 'irrigation',
      label: 'Irrigation & Solar',
      desc: 'Practical equipment and machinery that reduce manual labour requirements.',
      img: 'images/solar.jpeg'
    }
  ];

  const galleryGrid = document.getElementById('gallery-grid');
  const galleryFilterBtns = document.querySelectorAll('.gallery-filter-btn');
  const lightboxModal = document.getElementById('lightbox-modal');
  const lightboxImg = document.getElementById('lightbox-img');
  const lightboxCategory = document.getElementById('lightbox-category');
  const lightboxTitle = document.getElementById('lightbox-title');
  const lightboxDesc = document.getElementById('lightbox-desc');
  const lightboxClose = document.getElementById('lightbox-close');
  const lightboxCta = document.getElementById('lightbox-cta');

  function openLightbox(item) {
    if (!lightboxModal) return;
    lightboxImg.src = item.img;
    lightboxImg.alt = item.title;
    lightboxCategory.textContent = item.label;
    lightboxTitle.textContent = item.title;
    lightboxDesc.textContent = item.desc;
    lightboxModal.classList.remove('hidden');
  }

  function closeLightbox() {
    if (!lightboxModal) return;
    lightboxModal.classList.add('hidden');
  }

  function renderGallery(filter = 'all') {
    if (!galleryGrid) return;
    const filtered = filter === 'all'
      ? galleryItems
      : galleryItems.filter((item) => item.category === filter);

    galleryGrid.innerHTML = filtered.map((item, idx) => `
      <button type="button" data-gallery-idx="${idx}" class="gallery-card group relative rounded-2xl overflow-hidden bg-forest-950 aspect-[4/3] text-left shadow-sm hover:shadow-xl transition-all focus:outline-none">
        <img 
          src="${item.img}" 
          onerror="this.src='https://placehold.co/800x600/1B4332/FFFFFF?text=AVECROP+Gallery'"
          alt="${item.title}" 
          class="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
        />
        <div class="absolute inset-0 bg-gradient-to-t from-forest-950/90 via-forest-950/20 to-transparent opacity-90 group-hover:opacity-100 transition-opacity flex flex-col justify-end p-4">
          <span class="text-[10px] font-bold uppercase tracking-wider text-amber-400">${item.label}</span>
          <h3 class="font-display font-bold text-sm sm:text-base text-white leading-snug mt-0.5">${item.title}</h3>
        </div>
      </button>
    `).join('');

    galleryGrid.querySelectorAll('.gallery-card').forEach((card) => {
      card.addEventListener('click', () => {
        const idx = parseInt(card.getAttribute('data-gallery-idx'), 10);
        if (filtered[idx]) openLightbox(filtered[idx]);
      });
    });
  }

  galleryFilterBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      galleryFilterBtns.forEach((b) => {
        b.classList.remove('bg-forest-900', 'text-white', 'shadow-sm');
        b.classList.add('bg-slate-100', 'text-slate-700');
      });
      btn.classList.remove('bg-slate-100', 'text-slate-700');
      btn.classList.add('bg-forest-900', 'text-white', 'shadow-sm');
      renderGallery(btn.getAttribute('data-gallery-filter'));
    });
  });

  if (lightboxClose) lightboxClose.addEventListener('click', closeLightbox);
  if (lightboxCta) lightboxCta.addEventListener('click', closeLightbox);
  if (lightboxModal) {
    lightboxModal.addEventListener('click', (e) => {
      if (e.target === lightboxModal) closeLightbox();
    });
  }
  renderGallery('all');

  // 7. All 11 Customer Segments
  const customers = [
    'Small-scale farmers',
    'Emerging farmers',
    'Commercial farmers',
    'Farmer cooperatives',
    'Agricultural associations',
    'Agribusinesses',
    'Agricultural projects',
    'NGOs & development organisations',
    'Government institutions & programmes',
    'Schools & agricultural institutions',
    'Individuals investing in agriculture'
  ];

  const customersGrid = document.getElementById('customers-grid');
  if (customersGrid) {
    customersGrid.innerHTML = customers.map((c) => `
      <div class="flex items-center gap-3 p-3 rounded-xl bg-cream border border-slate-200/70">
        <span class="w-6 h-6 rounded-full bg-forest-700 text-white text-xs flex items-center justify-center shrink-0">✓</span>
        <span class="text-sm font-medium text-slate-800">${c}</span>
      </div>
    `).join('');
  }

  // 8. Cash Flow Inflows & Outflows
  const inflows = [
    'Sales of agricultural equipment and inputs',
    'Sales of seedling trays',
    'Drip irrigation system sales and installations',
    'Solar pump sales and installations',
    'Onion planter and agricultural machinery sales',
    'Technical and installation services',
    'Agricultural project contracts',
    'Supply contracts with organisations and institutions',
    'Future partnerships, investments and financing'
  ];

  const outflows = [
    'Purchasing stock and agricultural equipment',
    'Importation and transportation costs',
    'Staff salaries and allowances',
    'Office and warehouse expenses',
    'Vehicle and logistics costs',
    'Installation and technical-service costs',
    'Marketing and advertising',
    'Business registration and operating expenses',
    'Equipment maintenance',
    'Customer support and after-sales service',
    'Expansion of branches and inventory'
  ];

  const inflowsList = document.getElementById('inflows-list');
  const outflowsList = document.getElementById('outflows-list');
  if (inflowsList) {
    inflowsList.innerHTML = inflows.map((i) => `<li class="flex items-start gap-2.5"><span class="text-forest-700 font-bold">•</span><span>${i}</span></li>`).join('');
  }
  if (outflowsList) {
    outflowsList.innerHTML = outflows.map((o) => `<li class="flex items-start gap-2.5"><span class="text-amber-600 font-bold">•</span><span>${o}</span></li>`).join('');
  }

  // 9. Leadership Team (5 Executives from Pitch Deck)
  const team = [
    { name: 'Elijah Chisanga', role: 'Chief Executive Officer', initials: 'EC'},
    { name: 'Presli Chisanga', role: 'Company Director', initials: 'PC' },
    { name: 'Norman Miyoba', role: 'Media Communication Manager', initials: 'NM' },
    { name: 'Mukosha Chita', role: 'Accountant', initials: 'MC' },
    { name: 'Patience Mwansa', role: 'Operations Manager', initials: 'PM' }
  ];

  const teamGrid = document.getElementById('team-grid');
  if (teamGrid) {
    teamGrid.innerHTML = team.map((member) => `
      <div class="bg-white rounded-3xl p-6 border border-slate-200/80 shadow-sm text-center hover:border-forest-700 transition-all">
        <div class="w-20 h-20 mx-auto rounded-2xl bg-gradient-to-br from-forest-900 to-forest-700 text-amber-400 font-display font-extrabold text-2xl flex items-center justify-center shadow-md mb-4">
          ${member.initials}
        </div>
        <h3 class="font-display font-bold text-lg text-forest-900">${member.name}</h3>
        <p class="text-xs font-bold uppercase tracking-wider text-forest-700 mt-1">${member.role}</p>
      </div>
    `).join('');
  }

  // 10. Future Projects & 10-Point Expansion Roadmap
  const roadmap = [
    { num: '01', title: 'Expansion of Irrigation Solutions', desc: 'Scaling drip irrigation, solar pumping systems, and efficient water-management tech.' },
    { num: '02', title: 'Agricultural Machinery & Mechanisation', desc: 'Expanding farm machinery to reduce manual labour and raise productivity.' },
    { num: '03', title: 'Large-Scale Nursery & Seedling Production', desc: 'Developing commercial nursery operations supplying high-grade seedlings.' },
    { num: '04', title: 'Solar-Powered Agricultural Solutions', desc: 'Broadening solar applications for irrigation, water supply, and farm power.' },
    { num: '05', title: 'Agricultural Input Distribution', desc: 'Expanding reliable supply of fertilizers, seeds, and crop-production inputs.' },
    { num: '06', title: 'Farmer Support & Training', desc: 'Delivering hands-on agronomy workshops and practical field demonstrations.' },
    { num: '07', title: 'Regional Expansion', desc: 'Opening AVECROP outlets across Zambian provinces and neighbouring African markets.' },
    { num: '08', title: 'Production & Demonstration Farm', desc: 'Establishing live demo farms showcasing modern technologies in practice.' },
    { num: '09', title: 'Market-Linkage Services', desc: 'Connecting farmers directly with reliable buyers, off-takers, and agribusinesses.' },
    { num: '10', title: 'Development of the AVECROP Brand', desc: 'Launching proprietary AVECROP-branded agricultural products and equipment.' }
  ];

  const roadmapGrid = document.getElementById('roadmap-grid');
  if (roadmapGrid) {
    roadmapGrid.innerHTML = roadmap.map((step) => `
      <div class="bg-cream rounded-2xl p-5 border border-slate-200/80 hover:border-forest-700 transition-all">
        <span class="inline-block px-2.5 py-1 rounded-lg bg-forest-900 text-amber-400 font-mono text-xs font-bold mb-3">${step.num}</span>
        <h3 class="font-display font-bold text-base text-forest-900 leading-snug">${step.title}</h3>
        <p class="text-xs text-slate-600 mt-2 leading-relaxed">${step.desc}</p>
      </div>
    `).join('');
  }

  // 11. 7 Core Values
  const values = [
    { title: 'Integrity', desc: 'We operate honestly and transparently in every transaction.' },
    { title: 'Innovation', desc: 'We embrace practical technologies and new farming ideas.' },
    { title: 'Quality', desc: 'We deliver reliable, durable agricultural products and services.' },
    { title: 'Customer Focus', desc: 'We put the needs and success of our farmers first.' },
    { title: 'Professionalism', desc: 'We conduct our business responsibly and efficiently.' },
    { title: 'Sustainability', desc: 'We promote solutions that support long-term soil and farm productivity.' },
    { title: 'Growth', desc: 'We continuously seek opportunities to improve and expand.' }
  ];

  const valuesGrid = document.getElementById('values-grid');
  if (valuesGrid) {
    valuesGrid.innerHTML = values.map((v) => `
      <div class="bg-forest-950/60 border border-forest-700/60 rounded-2xl p-5">
        <h4 class="font-display font-bold text-base text-amber-400">${v.title}</h4>
        <p class="text-xs text-slate-300 mt-1.5 leading-relaxed">${v.desc}</p>
      </div>
    `).join('');
  }

  // 12. Contact Form Submission Handler
  const partnerForm = document.getElementById('partner-form');
  const formFeedback = document.getElementById('form-feedback');

  if (partnerForm && formFeedback) {
    partnerForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const name = document.getElementById('full-name').value.trim();
      const interest = document.getElementById('inquiry-type').value;

      formFeedback.textContent = `Thank you, ${name}! Your inquiry regarding "${interest}" has been recorded. Our AVECROP team will reach out shortly.`;
      formFeedback.classList.remove('hidden');
      partnerForm.reset();
    });
  }
});
