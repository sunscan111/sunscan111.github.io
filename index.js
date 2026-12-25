import LocomotiveScroll from 'locomotive-scroll';

const scroll = new LocomotiveScroll({
    lenisOptions: {
        lerp: 0.08,
        smoothWheel: true
    }
});

gsap.registerPlugin(ScrollTrigger);

ScrollTrigger.refresh();

// // Initialize GSAP
// gsap.registerPlugin(ScrollTrigger);

// // Refresh ScrollTrigger after initialization
// ScrollTrigger.refresh();


document.addEventListener("DOMContentLoaded", () => {
  // Footer year
  const yearElement = document.querySelector("#year");

  if (yearElement) {
    yearElement.textContent = new Date().getFullYear();
  }

  // Mobile navigation
  const menuToggle = document.querySelector("#menu-toggle");
  const mainNav = document.querySelector("#main-nav");

  if (menuToggle && mainNav) {
    menuToggle.addEventListener("click", () => {
      const isOpen = mainNav.classList.toggle("open");
      menuToggle.setAttribute("aria-expanded", String(isOpen));
    });

    mainNav.querySelectorAll("a").forEach((link) => {
      link.addEventListener("click", () => {
        mainNav.classList.remove("open");
        menuToggle.setAttribute("aria-expanded", "false");
      });
    });
  }

  // Stop here if GSAP CDN did not load
  if (typeof gsap === "undefined" || typeof ScrollTrigger === "undefined") {
    console.warn("GSAP or ScrollTrigger could not be loaded.");
    return;
  }

  gsap.registerPlugin(ScrollTrigger);

  const images = gsap.utils.toArray(".cinema-image");
  const captions = gsap.utils.toArray(".cinema-caption");
  const progress = document.querySelector("#cinema-progress-fill");
  const counter = document.querySelector("#cinema-counter");

  const isMobile = window.matchMedia("(max-width: 768px)").matches;
  const reduceMotion = window.matchMedia(
    "(prefers-reduced-motion: reduce)"
  ).matches;

  if (!images.length || !captions.length) return;

  // Mobile and reduced-motion fallback:
  // Keep the content readable without pinned scrolling.
  if (isMobile || reduceMotion) {
    images.forEach((image, index) => {
      gsap.set(image, {
        clearProps: "all"
      });

      if (index !== 0) {
        image.style.display = "none";
      }
    });

    captions.forEach((caption, index) => {
      caption.style.display = index === 0 ? "block" : "none";
    });

    if (progress) {
      progress.style.transform = "scaleX(0.33)";
    }

    return;
  }

  // Desktop cinematic scroll sequence
  const totalSlides = images.length;
  const slideDuration = 2.5;

  const timeline = gsap.timeline({
    scrollTrigger: {
      trigger: ".cinema-story",
      start: "top top",
      end: `+=${totalSlides * 1000}`,
      scrub: 1,
      pin: ".cinema-sticky",
      anticipatePin: 1,
      invalidateOnRefresh: true
    }
  });

  // Initial state
  images.forEach((image, index) => {
    gsap.set(image, {
      autoAlpha: index === 0 ? 1 : 0,
      clipPath: index === 0
        ? "inset(0% 0% 0% 0%)"
        : "inset(0% 0% 0% 100%)"
    });

    gsap.set(image.querySelector("img"), {
      scale: index === 0 ? 1 : 1.15
    });

    gsap.set(captions[index], {
      autoAlpha: index === 0 ? 1 : 0,
      y: index === 0 ? 0 : 25
    });
  });

  gsap.set(progress, {
    scaleX: 0,
    transformOrigin: "left center"
  });

  images.forEach((image, index) => {
    const caption = captions[index];
    const imageElement = image.querySelector("img");
    const start = index * slideDuration;

    // Reveal the image
    timeline.to(
      image,
      {
        autoAlpha: 1,
        clipPath: "inset(0% 0% 0% 0%)",
        duration: 0.8,
        ease: "power2.inOut"
      },
      start
    );

    // Slow cinematic image movement
    timeline.fromTo(
      imageElement,
      { scale: 1.15 },
      {
        scale: 1,
        duration: slideDuration,
        ease: "none"
      },
      start
    );

    // Reveal the caption
    timeline.to(
      caption,
      {
        autoAlpha: 1,
        y: 0,
        duration: 0.6,
        ease: "power3.out"
      },
      start + 0.35
    );

    // Update progress
    timeline.to(
      progress,
      {
        scaleX: (index + 1) / totalSlides,
        duration: 0.8,
        ease: "none"
      },
      start
    );

    // Update slide counter
    timeline.call(
      () => {
        if (counter) {
          counter.textContent =
            `0${index + 1} — 0${totalSlides}`;
        }
      },
      [],
      start + 0.35
    );

    // Fade the current caption before the next slide
    if (index < totalSlides - 1) {
      timeline.to(
        caption,
        {
          autoAlpha: 0,
          y: -20,
          duration: 0.4,
          ease: "power2.in"
        },
        start + 1.9
      );

      // Move the current image out
      timeline.to(
        image,
        {
          clipPath: "inset(0% 100% 0% 0%)",
          autoAlpha: 0,
          duration: 0.6,
          ease: "power2.inOut"
        },
        start + 2
      );
    }
  });

  // PIN SERVICES SECTION
const servicesSection = document.querySelector(".services");

if (servicesSection) {
  ScrollTrigger.create({
    trigger: servicesSection,
    start: "top top",
    end: "+=700",
    pin: true,
    pinSpacing: true,
    scrub: false,
    anticipatePin: 1
  });
}


  // Refresh calculations after images have loaded
  window.addEventListener("load", () => {
    ScrollTrigger.refresh();
  });

  // Refresh on resize
  let resizeTimer;

  window.addEventListener("resize", () => {
    clearTimeout(resizeTimer);

    resizeTimer = setTimeout(() => {
      ScrollTrigger.refresh();
    }, 250);
  });
});


gsap.from(".service-card", {
  y: 35,
  opacity: 0,
  duration: 0.6,
  stagger: 0.12,
  ease: "power2.out",
  scrollTrigger: {
    trigger: ".services",
    start: "top 75%",
    once: true
  }
});