const navToggle = document.querySelector('.navbar__toggle');
const navList = document.querySelector('.navbar__list');
const navLinks = document.querySelectorAll('.navbar__link');

// MOBILE NAVIGATION
if (navToggle && navList) {
  navToggle.addEventListener('click', () => {
    const isOpen = navList.classList.toggle('open');
    navToggle.setAttribute('aria-expanded', isOpen);
  });

  navLinks.forEach(link => {
    link.addEventListener('click', () => {
      navList.classList.remove('open');
      navToggle.setAttribute('aria-expanded', 'false');
    });
  });
}

// STICKY NAVIGATION
const header = document.querySelector('.header');
const navbar = document.querySelector('.navbar');

const handleSticky = () => {
  navbar.classList.toggle('sticky', window.scrollY > 80);
};

window.addEventListener('scroll', handleSticky, { passive: true });
handleSticky();

if (header && navbar) {
  const stickyObserver = new IntersectionObserver(
    ([entry]) => {
      navbar.classList.toggle('sticky', !entry.isIntersecting);
    },
    {
      root: null,
      threshold: 0,
    },
  );

  stickyObserver.observe(header);
}

// ACTIVE NAVIGATION LINKS
const navSections = document.querySelectorAll(
  '#home, #trust, #services, #why-us, #about, #gallery, #testimonials, #contact',
);

const navObserver = new IntersectionObserver(
  entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        navLinks.forEach(link => {
          link.classList.toggle(
            'active',
            link.getAttribute('href') === `#${entry.target.id}`,
          );
        });
      }
    });
  },
  {
    rootMargin: '-30% 0px -60% 0px',
  },
);

navSections.forEach(section => navObserver.observe(section));

// REVEAL SECTIONS ON SCROLL
// const sections = document.querySelectorAll(
//   '.trust, .services, .why-us, .about, .gallery, .section-stories, .contact',
// );

// const revealObserver = new IntersectionObserver(
//   (entries, observer) => {
//     entries.forEach(entry => {
//       if (!entry.isIntersecting) return;

//       entry.target.classList.add('show');
//       observer.unobserve(entry.target);
//     });
//   },
//   {
//     root: null,
//     threshold: 0.3,
//   },
// );

// // Observe sections
// sections.forEach(section => {
//   section.classList.add('hidden');
//   revealObserver.observe(section);
// });

// REVEAL SECTIONS ON SCROLL
const sections = document.querySelectorAll(
  '.trust, .services, .why-us, .about, .gallery, .section-stories, .contact',
);

const revealObserver = new IntersectionObserver(
  (entries, observer) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('show');
        observer.unobserve(entry.target);
      }
    });
  },
  {
    root: null,
    threshold: 0.1,
  },
);

sections.forEach(section => {
  section.classList.add('hidden');
  revealObserver.observe(section);
});

//lazy images loading //
// const lowResPis = document.querySelectorAll('img[data-src]');

// console.log(lowResPis);

// const lazypics = function (entries, observe) {
//   const [entry] = entries;

//   entry.target.addEventListener('load', function (e) {
//     entry.target.classList.remove('blur');
//   });

//   entry.target.src = entry.target.dataset.src;

//   observe.unobserve(entry.target);
// };
// const observepics = new IntersectionObserver(lazypics, {
//   root: null,
//   threshold: 0,
//   rootMargin: '200px',
// });

// lowResPis.forEach(image => {
//   observepics.observe(image);
// });

// LAZY IMAGE LOADING
const lowResPis = document.querySelectorAll('img[data-src]');

const lazypics = function (entries, observer) {
  entries.forEach(entry => {
    if (!entry.isIntersecting) return;

    const image = entry.target;

    image.addEventListener('load', () => {
      image.classList.remove('blur');
    });

    image.src = image.dataset.src;

    observer.unobserve(image);
  });
};

const observepics = new IntersectionObserver(lazypics, {
  root: null,
  threshold: 0,
  rootMargin: '200px',
});

lowResPis.forEach(image => {
  observepics.observe(image);
});

////////
// REGISTER SERVICE WORKER
// if ('serviceWorker' in navigator) {
//   window.addEventListener('load', () => {
//     navigator.serviceWorker
//       .register('./sw.js')
//       .then(registration => {
//         console.log('Service Worker registered:', registration.scope);
//       })
//       .catch(error => {
//         console.error('Service Worker registration failed:', error);
//       });
//   });
// }
// SERVICE WORKER REGISTRATION AND UPDATES
if ('serviceWorker' in navigator) {
  window.addEventListener('load', async () => {
    try {
      const registration = await navigator.serviceWorker.register(
        new URL('./sw.js', import.meta.url),
      );

      console.log('Service Worker registered:', registration.scope);

      const updateNotification = document.querySelector('#updateNotification');

      const updateBtn = document.querySelector('#updateBtn');

      let refreshing = false;

      // Detect a new waiting service worker
      const showUpdate = () => {
        if (registration.waiting && navigator.serviceWorker.controller) {
          updateNotification.hidden = false;
        }
      };

      showUpdate();

      registration.addEventListener('updatefound', () => {
        const newWorker = registration.installing;

        newWorker.addEventListener('statechange', () => {
          if (
            newWorker.state === 'installed' &&
            navigator.serviceWorker.controller
          ) {
            showUpdate();
          }
        });
      });

      // Check for updates when the page loads
      registration.update();

      // Activate the new version when the visitor clicks
      if (updateBtn) {
        updateBtn.addEventListener('click', () => {
          if (registration.waiting) {
            registration.waiting.postMessage('SKIP_WAITING');
          }
        });
      }

      // Reload when the new service worker takes control
      navigator.serviceWorker.addEventListener('controllerchange', () => {
        if (!refreshing) {
          refreshing = true;
          window.location.reload();
        }
      });
    } catch (error) {
      console.error('Service Worker registration failed:', error);
    }
  });
}

//
// PWA INSTALLATION
let deferredPrompt;

const installBtn = document.querySelector('#installAppBtn');

window.addEventListener('beforeinstallprompt', event => {
  event.preventDefault();

  deferredPrompt = event;

  if (installBtn) {
    installBtn.hidden = false;
  }
});

if (installBtn) {
  installBtn.addEventListener('click', async () => {
    if (!deferredPrompt) return;

    deferredPrompt.prompt();

    const { outcome } = await deferredPrompt.userChoice;

    console.log(`Installation result: ${outcome}`);

    deferredPrompt = null;
    installBtn.hidden = true;
  });
}

// Detect successful installation
window.addEventListener('appinstalled', () => {
  console.log('Fiberglass Repairs app installed successfully!');

  if (installBtn) {
    installBtn.hidden = true;
  }
});
