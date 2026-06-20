/* ==========================================================================
   PORTFÓLIO — ERICK MATHEUS DA SILVA VIEIRA
   script.js — interatividade, animações e validação de formulário
   ========================================================================== */

document.addEventListener('DOMContentLoaded', () => {

  /* ======================================================================
     1. ÍCONES LUCIDE
     ====================================================================== */
  function renderIcons() {
    if (window.lucide) {
      window.lucide.createIcons();
    }
  }
  if (window.lucide) {
    renderIcons();
  } else {
    window.addEventListener('load', renderIcons);
  }

  /* ======================================================================
     2. PRELOADER COM EFEITO DE DIGITAÇÃO
     ====================================================================== */
  const preloader = document.getElementById('preloader');
  const preloaderText = document.getElementById('preloaderText');
  const preloaderMessage = 'iniciando_portfolio.js';
  let preloaderIndex = 0;

  function typePreloader() {
    if (preloaderIndex < preloaderMessage.length) {
      preloaderText.textContent += preloaderMessage.charAt(preloaderIndex);
      preloaderIndex++;
      setTimeout(typePreloader, 45);
    } else {
      setTimeout(() => {
        preloader.classList.add('hidden');
        document.body.style.overflow = '';
        initScrollAnimations();
      }, 500);
    }
  }

  document.body.style.overflow = 'hidden';
  setTimeout(typePreloader, 300);

  setTimeout(() => {
    preloader.classList.add('hidden');
    document.body.style.overflow = '';
  }, 4000);

  /* ======================================================================
     3. CURSOR PERSONALIZADO (apenas dispositivos com mouse)
     ====================================================================== */
  const cursorDot = document.querySelector('.cursor-dot');
  const cursorRing = document.querySelector('.cursor-ring');
  const isTouchDevice = window.matchMedia('(hover: none), (pointer: coarse)').matches;

  if (!isTouchDevice && cursorDot && cursorRing) {
    let mouseX = 0, mouseY = 0;
    let ringX = 0, ringY = 0;

    window.addEventListener('mousemove', (e) => {
      mouseX = e.clientX;
      mouseY = e.clientY;
      cursorDot.style.left = `${mouseX}px`;
      cursorDot.style.top = `${mouseY}px`;
    });

    function animateRing() {
      ringX += (mouseX - ringX) * 0.18;
      ringY += (mouseY - ringY) * 0.18;
      cursorRing.style.left = `${ringX}px`;
      cursorRing.style.top = `${ringY}px`;
      requestAnimationFrame(animateRing);
    }
    animateRing();

    const hoverTargets = 'a, button, input, textarea, .project-card, .skill-bar, .tool-card, .service-card';
    document.addEventListener('mouseover', (e) => {
      if (e.target.closest(hoverTargets)) {
        cursorRing.classList.add('hovering');
      }
    });
    document.addEventListener('mouseout', (e) => {
      if (e.target.closest(hoverTargets)) {
        cursorRing.classList.remove('hovering');
      }
    });
  }

  /* ======================================================================
     4. BARRA DE PROGRESSO DE SCROLL
     ====================================================================== */
  const scrollProgressBar = document.getElementById('scrollProgressBar');

  function updateScrollProgress() {
    const scrollTop = window.scrollY;
    const docHeight = document.documentElement.scrollHeight - window.innerHeight;
    const progress = docHeight > 0 ? (scrollTop / docHeight) * 100 : 0;
    scrollProgressBar.style.width = `${progress}%`;
  }

  /* ======================================================================
     5. HEADER FIXO COM EFEITO AO ROLAR + NAV ATIVA
     ====================================================================== */
  const siteHeader = document.getElementById('siteHeader');
  const backToTopBtn = document.getElementById('backToTop');
  const allSections = document.querySelectorAll('main > section[id]');
  const navLinks = document.querySelectorAll('.nav-link');

  function handleHeaderScroll() {
    if (window.scrollY > 40) {
      siteHeader.classList.add('scrolled');
    } else {
      siteHeader.classList.remove('scrolled');
    }

    if (window.scrollY > 480) {
      backToTopBtn.classList.add('visible');
    } else {
      backToTopBtn.classList.remove('visible');
    }
  }

  function handleActiveNav() {
    const scrollPos = window.scrollY + (window.innerHeight * 0.35);
    let currentSection = allSections[0]?.id;

    allSections.forEach((section) => {
      if (scrollPos >= section.offsetTop) {
        currentSection = section.id;
      }
    });

    navLinks.forEach((link) => {
      link.classList.toggle('active', link.dataset.section === currentSection);
    });
  }

  let scrollTicking = false;
  window.addEventListener('scroll', () => {
    if (!scrollTicking) {
      requestAnimationFrame(() => {
        updateScrollProgress();
        handleHeaderScroll();
        handleActiveNav();
        revealOnScroll();
        animateSkillBarsOnView();
        scrollTicking = false;
      });
      scrollTicking = true;
    }
  });

  updateScrollProgress();
  handleHeaderScroll();
  handleActiveNav();

  /* ======================================================================
     6. BOTÃO VOLTAR AO TOPO
     ====================================================================== */
  backToTopBtn.addEventListener('click', () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  });

  /* ======================================================================
     7. MENU MOBILE
     ====================================================================== */
  const menuToggle = document.getElementById('menuToggle');
  const mobileMenu = document.getElementById('mobileMenu');
  const mobileLinks = document.querySelectorAll('.mobile-link');

  function closeMobileMenu() {
    menuToggle.classList.remove('active');
    menuToggle.setAttribute('aria-expanded', 'false');
    mobileMenu.classList.remove('open');
    document.body.classList.remove('menu-open');
  }

  menuToggle.addEventListener('click', () => {
    const isOpen = mobileMenu.classList.toggle('open');
    menuToggle.classList.toggle('active', isOpen);
    menuToggle.setAttribute('aria-expanded', String(isOpen));
    document.body.classList.toggle('menu-open', isOpen);
  });

  mobileLinks.forEach((link) => link.addEventListener('click', closeMobileMenu));

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && mobileMenu.classList.contains('open')) {
      closeMobileMenu();
    }
  });

  /* ======================================================================
     8. MODO ESCURO / CLARO
     ====================================================================== */
  const themeToggle = document.getElementById('themeToggle');
  const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;

  let currentTheme = window.__portfolioTheme || (prefersDark ? 'dark' : 'light');
  applyTheme(currentTheme);

  function applyTheme(theme) {
    if (theme === 'light') {
      document.documentElement.setAttribute('data-theme', 'light');
    } else {
      document.documentElement.removeAttribute('data-theme');
    }
    currentTheme = theme;
    window.__portfolioTheme = theme;
  }

  themeToggle.addEventListener('click', () => {
    applyTheme(currentTheme === 'light' ? 'dark' : 'light');
  });

  /* ======================================================================
     9. EFEITO DE DIGITAÇÃO NO TÍTULO PRINCIPAL (HERO)
     ====================================================================== */
  const typedTextEl = document.getElementById('typedText');
  const typedPhrases = [
    'Desenvolvedor Full Stack',
    'Especialista em React & Node.js',
    'Construtor de APIs escaláveis',
    'Apaixonado por código limpo'
  ];

  let phraseIndex = 0;
  let charIndex = 0;
  let isDeleting = false;

  function typeLoop() {
    const currentPhrase = typedPhrases[phraseIndex];

    if (!isDeleting) {
      typedTextEl.textContent = currentPhrase.substring(0, charIndex + 1);
      charIndex++;

      if (charIndex === currentPhrase.length) {
        isDeleting = true;
        setTimeout(typeLoop, 1800);
        return;
      }
      setTimeout(typeLoop, 65);
    } else {
      typedTextEl.textContent = currentPhrase.substring(0, charIndex - 1);
      charIndex--;

      if (charIndex === 0) {
        isDeleting = false;
        phraseIndex = (phraseIndex + 1) % typedPhrases.length;
        setTimeout(typeLoop, 400);
        return;
      }
      setTimeout(typeLoop, 35);
    }
  }
  typeLoop();

  /* ======================================================================
     10. ANIMAÇÕES AO APARECER NA TELA
     ====================================================================== */
  const aosElements = document.querySelectorAll('[data-aos]');

  function revealOnScroll() {
    const triggerPoint = window.innerHeight * 0.88;
    aosElements.forEach((el) => {
      if (el.classList.contains('aos-animate')) return;
      const rect = el.getBoundingClientRect();
      if (rect.top < triggerPoint) {
        const delay = parseInt(el.dataset.aosDelay || '0', 10);
        setTimeout(() => el.classList.add('aos-animate'), delay);
      }
    });
  }

  function initScrollAnimations() {
    revealOnScroll();
    animateSkillBarsOnView();
  }
  revealOnScroll();

  /* ======================================================================
     11. BARRAS DE HABILIDADES ANIMADAS AO ENTRAR NA TELA
     ====================================================================== */
  const skillFills = document.querySelectorAll('.skill-fill');

  function animateSkillBarsOnView() {
    const triggerPoint = window.innerHeight * 0.85;
    skillFills.forEach((fill) => {
      if (fill.classList.contains('in-view')) return;
      const rect = fill.getBoundingClientRect();
      if (rect.top < triggerPoint) {
        fill.classList.add('in-view');
      }
    });
  }
  animateSkillBarsOnView();

  /* ======================================================================
     12. ABAS DE HABILIDADES (Front-end / Back-end / Ferramentas)
     ====================================================================== */
  const skillsTabs = document.querySelectorAll('.skills-tab');
  const skillsPanels = document.querySelectorAll('.skills-panel');

  skillsTabs.forEach((tab) => {
    tab.addEventListener('click', () => {
      const target = tab.dataset.tab;

      skillsTabs.forEach((t) => t.classList.remove('active'));
      tab.classList.add('active');

      skillsPanels.forEach((panel) => {
        panel.classList.toggle('active', panel.dataset.panel === target);
      });

      setTimeout(animateSkillBarsOnView, 50);
    });
  });

  /* ======================================================================
     13. FILTRO DE PROJETOS
     ====================================================================== */
  const filterButtons = document.querySelectorAll('.filter-btn');
  const projectCards = document.querySelectorAll('.project-card');

  filterButtons.forEach((btn) => {
    btn.addEventListener('click', () => {
      const filter = btn.dataset.filter;

      filterButtons.forEach((b) => b.classList.remove('active'));
      btn.classList.add('active');

      projectCards.forEach((card) => {
        const matches = filter === 'all' || card.dataset.category === filter;
        card.classList.toggle('hidden-card', !matches);
        if (matches) card.classList.add('aos-animate');
      });
    });
  });

  /* ======================================================================
     14. VALIDAÇÃO E ENVIO DO FORMULÁRIO DE CONTATO
     (simulação de envio: não há backend real conectado)
     ====================================================================== */
  const contactForm = document.getElementById('contactForm');
  const submitBtn = document.getElementById('submitBtn');
  const formStatus = document.getElementById('formStatus');
  const toast = document.getElementById('toast');
  const toastMessage = document.getElementById('toastMessage');

  const validators = {
    name: (value) => {
      if (!value.trim()) return 'Por favor, digite seu nome.';
      if (value.trim().length < 2) return 'O nome deve ter ao menos 2 caracteres.';
      return '';
    },
    email: (value) => {
      const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      if (!value.trim()) return 'Por favor, digite seu e-mail.';
      if (!emailRegex.test(value.trim())) return 'Digite um e-mail válido.';
      return '';
    },
    subject: (value) => {
      if (!value.trim()) return 'Por favor, digite um assunto.';
      if (value.trim().length < 3) return 'O assunto deve ter ao menos 3 caracteres.';
      return '';
    },
    message: (value) => {
      if (!value.trim()) return 'Por favor, escreva sua mensagem.';
      if (value.trim().length < 10) return 'A mensagem deve ter ao menos 10 caracteres.';
      return '';
    }
  };

  function showFieldError(fieldName, message) {
    const input = contactForm.querySelector(`[name="${fieldName}"]`);
    const errorEl = contactForm.querySelector(`[data-error-for="${fieldName}"]`);
    const formGroup = input.closest('.form-group');

    errorEl.textContent = message;
    formGroup.classList.toggle('has-error', Boolean(message));
  }

  function validateField(fieldName) {
    const input = contactForm.querySelector(`[name="${fieldName}"]`);
    const errorMessage = validators[fieldName](input.value);
    showFieldError(fieldName, errorMessage);
    return !errorMessage;
  }

  Object.keys(validators).forEach((fieldName) => {
    const input = contactForm.querySelector(`[name="${fieldName}"]`);
    input.addEventListener('blur', () => validateField(fieldName));
    input.addEventListener('input', () => {
      const formGroup = input.closest('.form-group');
      if (formGroup.classList.contains('has-error')) {
        validateField(fieldName);
      }
    });
  });

  function showToast(message) {
    toastMessage.textContent = message;
    toast.classList.add('visible');
    setTimeout(() => toast.classList.remove('visible'), 4000);
  }

  contactForm.addEventListener('submit', (e) => {
    e.preventDefault();

    const fieldNames = Object.keys(validators);
    const validations = fieldNames.map(validateField);
    const isFormValid = validations.every(Boolean);

    if (!isFormValid) {
      formStatus.textContent = 'Por favor, corrija os campos destacados antes de enviar.';
      formStatus.className = 'form-status error';
      return;
    }

    submitBtn.classList.add('submitting');
    submitBtn.disabled = true;
    formStatus.textContent = '';
    formStatus.className = 'form-status';

    setTimeout(() => {
      submitBtn.classList.remove('submitting');
      submitBtn.disabled = false;

      formStatus.textContent = 'Mensagem enviada com sucesso! Retornarei o contato em breve.';
      formStatus.className = 'form-status success';

      showToast('Mensagem enviada com sucesso!');
      contactForm.reset();

      Object.keys(validators).forEach((fieldName) => showFieldError(fieldName, ''));
    }, 1400);
  });

  /* ======================================================================
     15. BOTÃO "BAIXAR CURRÍCULO"
     ====================================================================== */
  const downloadCvBtn = document.getElementById('downloadCvBtn');
  if (downloadCvBtn) {
    downloadCvBtn.addEventListener('click', (e) => {
      e.preventDefault();
      showToast('Substitua este botão pelo link real do seu currículo em PDF.');
    });
  }

  /* ======================================================================
     16. ROLAGEM SUAVE PARA LINKS INTERNOS
     ====================================================================== */
  document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
    anchor.addEventListener('click', (e) => {
      const targetId = anchor.getAttribute('href');
      if (targetId === '#' || targetId.length < 2) return;
      const targetEl = document.querySelector(targetId);
      if (targetEl) {
        e.preventDefault();
        const headerOffset = document.getElementById('siteHeader').offsetHeight;
        const targetPosition = targetEl.getBoundingClientRect().top + window.scrollY - headerOffset + 1;
        window.scrollTo({ top: targetPosition, behavior: 'smooth' });
      }
    });
  });

  /* ======================================================================
     17. ANO ATUAL NO RODAPÉ
     ====================================================================== */
  document.getElementById('currentYear').textContent = new Date().getFullYear();

});