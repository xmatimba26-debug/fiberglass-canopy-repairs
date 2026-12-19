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

const originalImages = {
  'pexels-harold-granados-115813190-10118423.jpg': new URL(
    './pictures/pexels-harold-granados-115813190-10118423.jpg',
    import.meta.url,
  ).href,

  'pexels-mohammad-hammad-2148098658-30250199.jpg': new URL(
    './pictures/pexels-mohammad-hammad-2148098658-30250199.jpg',
    import.meta.url,
  ).href,

  'pexels-dextarstudio-14542677.jpg': new URL(
    './pictures/pexels-dextarstudio-14542677.jpg',
    import.meta.url,
  ).href,

  '1_Sanding_Canopy.png': new URL(
    './pictures/1_Sanding_Canopy.png',
    import.meta.url,
  ).href,

  '2_Spray_Painting.png': new URL(
    './pictures/2_Spray_Painting.png',
    import.meta.url,
  ).href,

  '4_Finished_Bakkie.png': new URL(
    './pictures/4_Finished_Bakkie.png',
    import.meta.url,
  ).href,

  '3_Canopy_Parts.png': new URL(
    './pictures/3_Canopy_Parts.png',
    import.meta.url,
  ).href,

  'car-at-workshop.jpg': new URL(
    './pictures/car-at-workshop.jpg',
    import.meta.url,
  ).href,

  'conopy-3.jpg': new URL('./pictures/conopy-3.jpg', import.meta.url).href,

  'bakkie-sprayed.jpg': new URL(
    './pictures/bakkie-sprayed.jpg',
    import.meta.url,
  ).href,

  'bakkie-4.jpg': new URL('./pictures/bakkie-4.jpg', import.meta.url).href,

  'conopy-5.jpg': new URL('./pictures/conopy-5.jpg', import.meta.url).href,

  'vince-fleming-j3lf-Jn6deo-unsplash.jpg': new URL(
    './pictures/vince-fleming-j3lf-Jn6deo-unsplash.jpg',
    import.meta.url,
  ).href,

  'charles-etoroma-95UF6LXe-Lo-unsplash.jpg': new URL(
    './pictures/charles-etoroma-95UF6LXe-Lo-unsplash.jpg',
    import.meta.url,
  ).href,

  'linkedin-sales-solutions-pAtA8xe_iVM-unsplash.jpg': new URL(
    './pictures/linkedin-sales-solutions-pAtA8xe_iVM-unsplash.jpg',
    import.meta.url,
  ).href,

  'conopy-3a.jpg': new URL('./pictures/conopy-3a.jpg', import.meta.url).href,
};
// LAZY IMAGE LOADING
const lowResPis = document.querySelectorAll('img[data-src]');

const lazypics = function (entries, observer) {
  entries.forEach(entry => {
    if (!entry.isIntersecting) return;

    const image = entry.target;
    const imageName = image.dataset.src.split('/').pop();
    const imageUrl = originalImages[imageName];

    if (!imageUrl) {
      console.error('Image not found in map, keeping placeholder:', imageName);
      image.classList.remove('blur');
      observer.unobserve(image);
      return;
    }

    image.addEventListener('load', () => image.classList.remove('blur'), {
      once: true,
    });

    image.addEventListener(
      'error',
      () => {
        console.error('Failed to load image:', imageUrl);
        image.classList.remove('blur');
      },
      { once: true },
    );

    image.src = imageUrl;
    observer.unobserve(image);
  });
};

const observepics = new IntersectionObserver(lazypics, {
  root: null,
  threshold: 0,
  rootMargin: '200px',
});

lowResPis.forEach(image => observepics.observe(image));
//////////
// LAZY IMAGE LOADING
// const lowResPis = document.querySelectorAll('img[data-src]');

// const lazypics = function (entries, observer) {
//   entries.forEach(entry => {
//     if (!entry.isIntersecting) return;

//     const image = entry.target;

//     const imageName = image.dataset.src.split('/').pop();
//     // const imageUrl = originalImages[imageName];

//     const imageUrl = originalImages[imageName] || image.dataset.src;

//     image.addEventListener('load', () => {
//       image.classList.remove('blur');
//     });

//     image.addEventListener('error', () => {
//       console.error('Failed to load image:', imageUrl);
//     });

//     image.src = imageUrl;

//     observer.unobserve(image);
//   });
// };

// const observepics = new IntersectionObserver(lazypics, {
//   root: null,
//   threshold: 0,
//   rootMargin: '200px',
// });

// lowResPis.forEach(image => {
//   observepics.observe(image);
// });
////////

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

console.log('love');
