// Wait until the page elements are available before starting the effects.
document.addEventListener('DOMContentLoaded', () => {

  // Reveal sections when they enter the screen.
  const revealItems = document.querySelectorAll('.section-reveal');

  if ('IntersectionObserver' in window) {
    const revealObserver = new IntersectionObserver((entries, observer) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12 });

    revealItems.forEach(item => revealObserver.observe(item));
  } else {
    revealItems.forEach(item => item.classList.add('visible'));
  }

  // Scroll progress bar.
  const progressBar = document.getElementById('scrollProgress');

  function updateProgress() {
    if (!progressBar) return;

    const scrollable = document.documentElement.scrollHeight - window.innerHeight;

    const progress = scrollable > 0
      ? (window.scrollY / scrollable) * 100
      : 0;

    progressBar.style.width = `${progress}%`;
  }

  window.addEventListener('scroll', updateProgress, { passive: true });
  updateProgress();

  // Mobile navigation.
  const menuToggle = document.getElementById('menuToggle');
  const navMenu = document.getElementById('navMenu');

  if (menuToggle && navMenu) {

    menuToggle.addEventListener('click', () => {
      const isOpen = navMenu.classList.toggle('open');

      menuToggle.setAttribute('aria-expanded', String(isOpen));
      menuToggle.textContent = isOpen ? '×' : '☰';
    });

    navMenu.querySelectorAll('a').forEach(link => {
      link.addEventListener('click', () => {
        navMenu.classList.remove('open');
        menuToggle.setAttribute('aria-expanded', 'false');
        menuToggle.textContent = '☰';
      });
    });
  }

  // Animated role text.
  const roles = [
    'Software Developer',
    'Problem Solver',
    'Lifelong Learner'
  ];

  const typingText = document.getElementById('typingText');

  if (typingText) {
    let roleIndex = 0;
    let charIndex = roles[0].length;
    let deleting = false;

    function typeRole() {
      const currentRole = roles[roleIndex];

      if (!deleting) {
        charIndex++;
        typingText.textContent = currentRole.slice(0, charIndex);

        if (charIndex >= currentRole.length) {
          deleting = true;
          setTimeout(typeRole, 1400);
          return;
        }

      } else {
        charIndex--;
        typingText.textContent = currentRole.slice(0, charIndex);

        if (charIndex <= 0) {
          deleting = false;
          roleIndex = (roleIndex + 1) % roles.length;
        }
      }

      setTimeout(typeRole, deleting ? 45 : 85);
    }

    setTimeout(typeRole, 1800);
  }

  // Project details modal.
  const modal = document.getElementById('projectModal');
  const projectTitle = document.getElementById('projectTitle');
  const projectDescription = document.getElementById('projectDescription');
  const closeModalButton = document.getElementById('closeModal');
  const modalDoneButton = document.getElementById('modalDone');

  function closeProject() {
    if (!modal) return;

    modal.classList.remove('active');
    document.body.style.overflow = '';
  }

  if (modal && projectTitle && projectDescription) {

    document.querySelectorAll('.text-button').forEach(button => {

      button.addEventListener('click', () => {
        projectTitle.textContent = button.dataset.title || '';
        projectDescription.textContent = button.dataset.description || '';

        modal.classList.add('active');
        document.body.style.overflow = 'hidden';

        closeModalButton?.focus();
      });

    });

    closeModalButton?.addEventListener('click', closeProject);
    modalDoneButton?.addEventListener('click', closeProject);

    modal.addEventListener('click', event => {
      if (event.target === modal) {
        closeProject();
      }
    });

    document.addEventListener('keydown', event => {
      if (event.key === 'Escape') {
        closeProject();
      }
    });
  }

  // Highlight the navigation link for the visible section.
  if (navMenu && 'IntersectionObserver' in window) {

    const pageSections = document.querySelectorAll('main section[id]');

    const navObserver = new IntersectionObserver(entries => {

      entries.forEach(entry => {
        if (!entry.isIntersecting) return;

        navMenu.querySelectorAll('a').forEach(link => {
          link.classList.toggle(
            'active',
            link.getAttribute('href') === `#${entry.target.id}`
          );
        });
      });

    }, { rootMargin: '-35% 0px -55% 0px' });

    pageSections.forEach(section => navObserver.observe(section));
  }

  // Premium intro animation.
  const intro = document.getElementById('intro-screen');

  if (intro) {

    window.setTimeout(() => {

      intro.classList.add('hide-intro');

      window.setTimeout(() => {
        intro.remove();
      }, 900);

    }, 3800);
  }

});