/**
 * MITHAAS – The Art of Indian Sweets
 * GSAP ScrollTrigger Choreography, Canvas Particle Engines & SVG Animations
 */

(function () {
  "use strict";

  if (typeof gsap === "undefined") {
    const preloader = document.getElementById("preloader");
    if (preloader) preloader.style.display = "none";
    return;
  }

  gsap.registerPlugin(ScrollTrigger, ScrollToPlugin);

  const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const activeObservers = [];
  const activeRafs = new Set();

  /**
   * Dismisses the luxury preloader and triggers hero entrance.
   */
  function initPreloader(onComplete) {
    const preloader = document.getElementById("preloader");
    if (!preloader) {
      if (onComplete) onComplete();
      return;
    }

    const hidePreloader = () => {
      gsap.to(preloader, {
        opacity: 0,
        duration: 0.65,
        ease: "power2.out",
        onComplete: () => {
          preloader.style.display = "none";
          if (onComplete) onComplete();
        }
      });
    };

    if (document.readyState === "complete") {
      setTimeout(hidePreloader, 350);
    } else {
      window.addEventListener("load", () => setTimeout(hidePreloader, 350), { once: true });
      // Fallback safeguard
      setTimeout(hidePreloader, 2200);
    }
  }

  /**
   * Splits headline text into word + character spans for staggered GSAP reveals.
   */
  function splitTextIntoChars(element) {
    if (!element || element.dataset.splitDone === "true") return [];
    const rawText = element.textContent.trim().replace(/\s+/g, " ");
    element.setAttribute("aria-label", rawText);
    element.innerHTML = "";

    const chars = [];
    const words = rawText.split(" ");

    words.forEach((word, wIndex) => {
      const wordSpan = document.createElement("span");
      wordSpan.className = "word";

      Array.from(word).forEach((letter) => {
        const charSpan = document.createElement("span");
        charSpan.className = "char";
        charSpan.textContent = letter;
        wordSpan.appendChild(charSpan);
        chars.push(charSpan);
      });

      element.appendChild(wordSpan);
      if (wIndex < words.length - 1) {
        element.appendChild(document.createTextNode(" "));
      }
    });

    element.dataset.splitDone = "true";
    return chars;
  }

  /**
   * Lightweight reusable ambient gold particle canvas with off-screen pause.
   */
  function createAmbientGoldCanvas(canvasId, particleCount) {
    const canvas = document.getElementById(canvasId);
    if (!canvas || prefersReducedMotion) return;

    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const isMobile = window.innerWidth < 768;
    const count = isMobile ? Math.max(18, Math.floor(particleCount * 0.45)) : particleCount;

    let width = 0;
    let height = 0;
    let isVisible = true;
    let rafId = null;

    const particles = Array.from({ length: count }, () => ({
      x: Math.random(),
      y: Math.random(),
      r: 1.1 + Math.random() * 2.6,
      vx: (Math.random() - 0.5) * 0.0003,
      vy: -(0.00025 + Math.random() * 0.00065),
      alpha: 0.25 + Math.random() * 0.65,
      twinkle: Math.random() * Math.PI * 2,
      hue: Math.random() > 0.35 ? "248, 210, 106" : "255, 138, 43"
    }));

    function resize() {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = canvas.clientWidth || window.innerWidth;
      height = canvas.clientHeight || window.innerHeight;
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    }

    function render() {
      if (!isVisible) {
        rafId = null;
        return;
      }

      ctx.clearRect(0, 0, width, height);

      for (let i = 0; i < particles.length; i++) {
        const p = particles[i];
        p.x += p.vx;
        p.y += p.vy;
        p.twinkle += 0.03;

        if (p.y < -0.04) {
          p.y = 1.04;
          p.x = Math.random();
        }
        if (p.x < -0.04) p.x = 1.04;
        if (p.x > 1.04) p.x = -0.04;

        const px = p.x * width;
        const py = p.y * height;
        const pulse = p.alpha * (0.65 + 0.35 * Math.sin(p.twinkle));

        ctx.beginPath();
        ctx.arc(px, py, p.r, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(${p.hue}, ${pulse.toFixed(3)})`;
        ctx.fill();
      }

      rafId = requestAnimationFrame(render);
      activeRafs.add(rafId);
    }

    resize();
    window.addEventListener("resize", resize, { passive: true });

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          isVisible = entry.isIntersecting;
          if (isVisible && !rafId) {
            rafId = requestAnimationFrame(render);
          }
        });
      },
      { threshold: 0.05 }
    );
    observer.observe(canvas);
    activeObservers.push(observer);

    rafId = requestAnimationFrame(render);
  }

  /**
   * 1. HERO SECTION ANIMATIONS
   */
  function initHeroAnimations() {
    const headlineEl = document.getElementById("heroHeadline");
    const subheadingEl = document.getElementById("heroSubheading");
    const ladduWrapper = document.getElementById("heroLadduWrapper");
    const boondiOrbit = document.getElementById("heroBoondiOrbit");
    const ctaWrap = document.querySelector(".hero-cta-wrap");
    const eyebrow = document.querySelector(".hero-eyebrow");

    createAmbientGoldCanvas("heroParticlesCanvas", 65);

    // Populate floating boondi particles around the hero laddu
    if (boondiOrbit) {
      const moteCount = window.innerWidth < 768 ? 10 : 18;
      for (let i = 0; i < moteCount; i++) {
        const mote = document.createElement("span");
        mote.className = "boondi-mote";
        const size = 6 + Math.random() * 9;
        const angle = (i / moteCount) * Math.PI * 2;
        const radius = 44 + (i % 3) * 8;
        mote.style.width = `${size}px`;
        mote.style.height = `${size}px`;
        mote.style.left = `${50 + Math.cos(angle) * radius}%`;
        mote.style.top = `${50 + Math.sin(angle) * radius}%`;
        boondiOrbit.appendChild(mote);

        if (!prefersReducedMotion) {
          gsap.to(mote, {
            x: `random(-16, 16)`,
            y: `random(-18, 18)`,
            scale: `random(0.75, 1.25)`,
            duration: 2.6 + Math.random() * 2.2,
            repeat: -1,
            yoyo: true,
            ease: "sine.inOut",
            delay: Math.random() * 1.5
          });
        }
      }
    }

    if (prefersReducedMotion) return;

    const chars = splitTextIntoChars(headlineEl);

    const heroTl = gsap.timeline({ defaults: { ease: "power3.out" } });
    heroTl
      .from(eyebrow, { opacity: 0, y: 18, duration: 0.7 })
      .from(
        chars,
        {
          opacity: 0,
          y: 36,
          rotateX: -45,
          duration: 0.75,
          stagger: 0.018
        },
        "-=0.45"
      )
      .from(subheadingEl, { opacity: 0, y: 20, duration: 0.75 }, "-=0.45")
      .from(
        ladduWrapper,
        {
          opacity: 0,
          scale: 0.62,
          rotation: -36,
          duration: 1.35,
          ease: "power2.out"
        },
        "-=0.65"
      )
      .from(".hero-satellite", { opacity: 0, scale: 0.45, duration: 0.85, stagger: 0.14, ease: "back.out(1.4)" }, "-=0.65")
      .from(ctaWrap, { opacity: 0, y: 20, duration: 0.65 }, "-=0.5");

    // Continuous subtle rotation of the hero Motichoor Laddu & mandala rings
    gsap.set(".hero-laddu-img", { scale: 1.42 });
    gsap.to(".hero-laddu-img", {
      rotation: 360,
      duration: 95,
      repeat: -1,
      ease: "none"
    });

    gsap.to(".hero-light-beams", {
      rotation: 360,
      duration: 60,
      repeat: -1,
      ease: "none"
    });

    gsap.to(".hero-mandala-ring--outer", {
      rotation: 360,
      duration: 120,
      repeat: -1,
      ease: "none"
    });

    gsap.to(".hero-mandala-ring--inner", {
      rotation: -360,
      duration: 90,
      repeat: -1,
      ease: "none"
    });

    // Scroll-driven zoom on hero laddu image
    gsap.to(".hero-laddu-img", {
      scale: 1.6,
      ease: "none",
      scrollTrigger: {
        trigger: "#home",
        start: "top top",
        end: "bottom top",
        scrub: true
      }
    });

    // Subtle Mouse Movement Parallax (Desktop)
    const heroSection = document.getElementById("home");
    if (heroSection && window.innerWidth >= 900) {
      const quickX = gsap.quickTo(ladduWrapper, "x", { duration: 0.6, ease: "power3.out" });
      const quickY = gsap.quickTo(ladduWrapper, "y", { duration: 0.6, ease: "power3.out" });
      const parallaxEls = heroSection.querySelectorAll("[data-parallax]");

      heroSection.addEventListener("mousemove", (e) => {
        const rect = heroSection.getBoundingClientRect();
        const nx = (e.clientX - rect.left) / rect.width - 0.5;
        const ny = (e.clientY - rect.top) / rect.height - 0.5;

        quickX(nx * 24);
        quickY(ny * 20);

        parallaxEls.forEach((el) => {
          const factor = parseFloat(el.dataset.parallax || "0.04") * 260;
          gsap.to(el, {
            x: nx * factor,
            y: ny * factor,
            duration: 0.7,
            ease: "power2.out",
            overwrite: "auto"
          });
        });
      });
    }
  }

  /**
   * 2. 3D ROYAL MITHAI BOX UNBOXING & LADDU BURST ON SCROLL
   * Box sits sealed with laddus packed inside -> on scroll, ribbon unties,
   * 3D lid opens upward, and 26+ real Motichoor Laddus burst & cascade out!
   */
  function initLadduExplosion() {
    const section = document.getElementById("magic-motichoor");
    const stage = document.getElementById("unboxStage");
    const box3d = document.getElementById("mithaiBox3d");
    const lid = document.getElementById("mithaiBoxLid");
    const ribbonH = document.getElementById("boxRibbonH");
    const ribbonV = document.getElementById("boxRibbonV");
    const seal = document.getElementById("boxSeal");
    const packedLaddus = document.querySelectorAll("#boxPackedGrid .laddu-sphere");
    const burstLayer = document.getElementById("ladduBurstLayer");
    const ambientGlow = document.getElementById("unboxAmbientGlow");
    const phaseLabel = document.getElementById("explosionPhaseLabel");
    const phaseText = document.getElementById("unboxPhaseText");
    const progressFill = document.getElementById("explosionProgressFill");
    const replayBtn = document.getElementById("replayExplosionBtn");

    if (!section || !stage || !box3d || !lid || !burstLayer) return;

    const isMobile = window.innerWidth < 768;
    const ladduCount = isMobile ? 16 : 26;
    const sparkCount = isMobile ? 18 : 34;

    // Create 26+ real Motichoor Laddu spheres tucked inside the box ready to burst out
    const burstLaddus = [];
    const spreadX = isMobile ? 175 : 440;
    const spreadYUp = isMobile ? 210 : 270;
    const spreadYDown = isMobile ? 130 : 170;

    for (let i = 0; i < ladduCount; i++) {
      const el = document.createElement("div");
      el.className = "burst-laddu";
      const size = isMobile ? 52 + (i % 4) * 12 : 66 + (i % 5) * 15;
      el.style.width = `${size}px`;
      el.style.height = `${size}px`;
      el.style.marginLeft = `${-size / 2}px`;
      el.style.marginTop = `${-size / 2}px`;

      const img = document.createElement("img");
      img.src = "assets/images/motichoor-laddu-hero.jpg";
      img.alt = "";
      img.loading = "eager";
      el.appendChild(img);
      burstLayer.appendChild(el);

      // Compute balanced radial-fan burst trajectories outward from the open box
      const t = i / ladduCount;
      const fanAngle = -Math.PI + t * Math.PI * 2;
      const ringBias = 0.55 + ((i * 37) % 45) / 100;
      const targetX = Math.cos(fanAngle) * spreadX * ringBias;
      const rawY = Math.sin(fanAngle) * (Math.sin(fanAngle) < 0 ? spreadYUp : spreadYDown) * ringBias;
      const targetY = rawY - (isMobile ? 40 : 55); // Bias upward eruption out of the tray

      burstLaddus.push({
        el,
        targetX,
        targetY,
        rot: ((i % 2 === 0 ? 1 : -1) * (90 + ((i * 29) % 160))),
        scale: 0.85 + (i % 4) * 0.16,
        delay: (i % 6) * 0.03
      });
    }

    // Create golden boondi / saffron sparks that erupt alongside the laddus
    const burstSparks = [];
    for (let i = 0; i < sparkCount; i++) {
      const sp = document.createElement("span");
      sp.className = "burst-spark";
      const size = 6 + (i % 4) * 3;
      sp.style.width = `${size}px`;
      sp.style.height = `${size}px`;
      burstLayer.appendChild(sp);

      const angle = (i / sparkCount) * Math.PI * 2 + 0.15;
      const dist = (isMobile ? 160 : 320) + ((i * 43) % 160);
      burstSparks.push({
        el: sp,
        targetX: Math.cos(angle) * dist,
        targetY: Math.sin(angle) * dist * 0.72 - 30
      });
    }

    if (prefersReducedMotion) {
      gsap.set(lid, { rotateX: 112 });
      gsap.set([ribbonH, ribbonV, seal], { opacity: 0 });
      burstLaddus.forEach((item) => {
        gsap.set(item.el, {
          x: item.targetX,
          y: item.targetY,
          scale: item.scale,
          opacity: 1
        });
      });
      return;
    }

    const phases = [
      {
        at: 0,
        pill: "01 · Sealed Velvet Box",
        desc: "Scroll gently to unseal our velvet Mithai Box & watch golden laddus burst forth."
      },
      {
        at: 0.16,
        pill: "02 · Opening the Royal Box",
        desc: "Satin ribbons part and the velvet lid lifts to reveal freshly rolled Motichoor laddus."
      },
      {
        at: 0.4,
        pill: "03 · Laddus Bursting Out!",
        desc: "Dher saare saffron Motichoor laddus leap out of the tray in golden abundance."
      },
      {
        at: 0.78,
        pill: "04 · Pure Festive Abundance",
        desc: "Handcrafted daily in pure Bilona desi ghee & Kashmiri saffron."
      }
    ];

    const tl = gsap.timeline({
      scrollTrigger: {
        trigger: section,
        start: "top top",
        end: isMobile ? "+=1500" : "+=2300",
        scrub: 1,
        pin: stage,
        anticipatePin: 1,
        invalidateOnRefresh: true,
        onUpdate: (self) => {
          const p = self.progress;
          if (progressFill) progressFill.style.transform = `scaleX(${p.toFixed(3)})`;
          let active = phases[0];
          for (const item of phases) {
            if (p >= item.at) active = item;
          }
          if (phaseLabel && phaseLabel.textContent !== active.pill) {
            phaseLabel.textContent = active.pill;
          }
          if (phaseText && phaseText.textContent !== active.desc) {
            phaseText.textContent = active.desc;
          }
        }
      }
    });

    // Stage 1: Untie gold ribbon & wax seal
    tl.to(seal, { scale: 1.3, rotation: 90, opacity: 0, duration: 0.45, ease: "power2.in" })
      .to(ribbonH, { scaleX: 0, opacity: 0, duration: 0.45, ease: "power2.in" }, "<0.05")
      .to(ribbonV, { scaleY: 0, opacity: 0, duration: 0.45, ease: "power2.in" }, "<");

    // Stage 2: 3D lid hinges open & golden light pours out
    tl.to(lid, {
      rotateX: 114,
      duration: 1.15,
      ease: "power2.inOut"
    })
      .to(
        box3d,
        {
          rotateX: 30,
          y: 44,
          scale: 1.04,
          duration: 1.15,
          ease: "power2.out"
        },
        "<"
      )
      .to(
        ambientGlow,
        {
          opacity: 0.95,
          scale: 1.25,
          duration: 1.1,
          ease: "power2.out"
        },
        "<0.2"
      );

    // Stage 3: Packed laddus inside tray spring upward + 26+ real laddus burst out across screen!
    tl.to(
      packedLaddus,
      {
        y: -46,
        scale: 1.22,
        rotation: 24,
        stagger: { each: 0.04, from: "center" },
        duration: 0.75,
        ease: "back.out(1.6)"
      },
      "-=0.15"
    );

    tl.addLabel("burst", "-=0.45");

    burstLaddus.forEach((item) => {
      tl.fromTo(
        item.el,
        { x: 0, y: 12, scale: 0.25, rotation: 0, opacity: 0 },
        {
          x: item.targetX,
          y: item.targetY,
          scale: item.scale,
          rotation: item.rot,
          opacity: 1,
          duration: 1.55,
          ease: "power3.out"
        },
        `burst+=${item.delay}`
      );
    });

    burstSparks.forEach((sp, idx) => {
      tl.fromTo(
        sp.el,
        { x: 0, y: 10, scale: 0.2, opacity: 0 },
        {
          x: sp.targetX,
          y: sp.targetY,
          scale: 1.15,
          opacity: 0.92,
          duration: 1.3,
          ease: "power2.out"
        },
        `burst+=${(idx % 5) * 0.025}`
      );
    });

    // Stage 4: Gentle suspended float & expansion as you finish scrolling the unboxing
    tl.to(
      ".burst-laddu",
      {
        y: "-=26",
        rotation: "+=20",
        duration: 0.9,
        ease: "sine.inOut"
      }
    );

    if (replayBtn) {
      replayBtn.addEventListener("click", () => {
        const st = tl.scrollTrigger;
        if (!st) return;
        gsap.to(window, {
          scrollTo: { y: st.start, autoKill: false },
          duration: 0.5,
          ease: "power2.out",
          onComplete: () => {
            gsap.to(window, {
              scrollTo: { y: st.end - 30, autoKill: false },
              duration: 4.2,
              ease: "power1.inOut"
            });
          }
        });
      });
    }
  }

  /**
   * 3. CHASHNI EXPERIENCE SECTION
   */
  function initChashniExperience() {
    const stage = document.getElementById("chashniStage");
    const stream = document.getElementById("chashniStreamPath");
    const sheen = document.getElementById("chashniStreamSheen");
    const vessel = document.getElementById("gulabJamunVessel");
    const gloss = document.getElementById("gulabGlossOverlay");
    const ripples = document.querySelectorAll(".chashni-ripple");
    const droplets = document.querySelectorAll(".syrup-drop");
    const pourBtn = document.getElementById("pourChashniBtn");

    if (!stage || prefersReducedMotion) return;

    function buildChashniTimeline() {
      const tl = gsap.timeline();
      tl.fromTo(
        [stream, sheen],
        { scaleY: 0, opacity: 0.2 },
        { scaleY: 1, opacity: 1, duration: 0.9, ease: "power2.inOut" }
      )
        .to(vessel, { y: 18, scale: 0.97, duration: 0.75, ease: "sine.inOut" }, "-=0.35")
        .fromTo(
          ripples,
          { scale: 0.35, opacity: 0.9 },
          { scale: 1.45, opacity: 0, duration: 1.1, stagger: 0.18, ease: "power1.out" },
          "-=0.45"
        )
        .fromTo(
          gloss,
          { xPercent: -120 },
          { xPercent: 140, duration: 1.15, ease: "power2.inOut" },
          "-=0.85"
        )
        .to(vessel, { y: 0, scale: 1, duration: 0.85, ease: "elastic.out(1, 0.55)" }, "-=0.4")
        .to([stream, sheen], { opacity: 0.25, duration: 0.7 }, "-=0.3");
      return tl;
    }

    ScrollTrigger.create({
      trigger: "#chashni-experience",
      start: "top 65%",
      once: true,
      onEnter: () => buildChashniTimeline()
    });

    // Continuous subtle floating syrup droplets
    gsap.to(droplets, {
      y: 26,
      opacity: 0.4,
      duration: 2.2,
      stagger: { each: 0.3, repeat: -1, yoyo: true },
      ease: "sine.inOut"
    });

    if (pourBtn) {
      pourBtn.addEventListener("click", () => buildChashniTimeline());
    }
  }

  /**
   * 4. JALEBI SPIRAL ANIMATION
   */
  function initJalebiSpiral() {
    const section = document.getElementById("jalebi-spiral");
    const spiralPath = document.getElementById("jalebiSpiralPath");
    const highlightPath = document.getElementById("jalebiHighlightPath");
    const wrapper = document.getElementById("jalebiSpiralWrapper");
    const shine = document.querySelector(".jalebi-shine");
    const drops = document.querySelectorAll(".j-drop");

    if (!section || !spiralPath || prefersReducedMotion) return;

    [spiralPath, highlightPath].forEach((path) => {
      if (!path) return;
      const len = path.getTotalLength();
      path.style.strokeDasharray = `${len}`;
      path.style.strokeDashoffset = `${len}`;
    });

    const tl = gsap.timeline({
      scrollTrigger: {
        trigger: section,
        start: "top 68%",
        toggleActions: "play none none reverse"
      }
    });

    tl.to(spiralPath, { strokeDashoffset: 0, duration: 2.1, ease: "power2.inOut" })
      .to(highlightPath, { strokeDashoffset: 0, duration: 1.7, ease: "power2.inOut" }, "-=1.5")
      .fromTo(
        ".jalebi-photo",
        { opacity: 0.15, scale: 0.92 },
        { opacity: 0.78, scale: 1.04, duration: 1.2, ease: "power2.out" },
        "-=1.1"
      );

    // Continuous slow rotation & opposite-direction background rings
    gsap.to(wrapper, { rotation: 360, duration: 48, repeat: -1, ease: "none" });
    gsap.to(".jalebi-ring--cw", { rotation: 360, duration: 36, repeat: -1, ease: "none" });
    gsap.to(".jalebi-ring--ccw", { rotation: -360, duration: 44, repeat: -1, ease: "none" });

    // Travelling golden shine across Jalebi surface
    if (shine) {
      gsap.fromTo(
        shine,
        { xPercent: -120 },
        {
          xPercent: 140,
          duration: 2.4,
          repeat: -1,
          repeatDelay: 2.2,
          ease: "power2.inOut"
        }
      );
    }

    // Falling chashni droplets over Jalebi
    gsap.to(drops, {
      y: 440,
      opacity: 0,
      duration: 2.4,
      stagger: { each: 0.45, repeat: -1 },
      ease: "power1.in"
    });
  }

  /**
   * 5. SIGNATURE SWEETS HORIZONTAL SCROLL GALLERY
   */
  function initSignatureSweetsGallery() {
    const section = document.getElementById("sweets");
    const pinWrap = document.getElementById("sweetsHorizontalPin");
    const track = document.getElementById("sweetsTrack");

    if (!section || !pinWrap || !track || prefersReducedMotion) return;

    const mm = gsap.matchMedia();

    mm.add("(min-width: 901px)", () => {
      const getScrollDist = () => Math.max(0, track.scrollWidth - window.innerWidth + 80);

      gsap.to(track, {
        x: () => -getScrollDist(),
        ease: "none",
        scrollTrigger: {
          trigger: pinWrap,
          start: "top 11%",
          end: () => `+=${getScrollDist()}`,
          pin: true,
          scrub: 1,
          invalidateOnRefresh: true,
          anticipatePin: 1
        }
      });
    });

    mm.add("(max-width: 900px)", () => {
      pinWrap.style.overflowX = "auto";
      pinWrap.style.webkitOverflowScrolling = "touch";

      gsap.from(".sweet-card", {
        opacity: 0,
        y: 30,
        duration: 0.65,
        stagger: 0.1,
        scrollTrigger: {
          trigger: section,
          start: "top 75%"
        }
      });
    });
  }

  /**
   * 6. KAJU KATLI GEOMETRIC SECTION
   */
  function initKajuGeometric() {
    const stage = document.getElementById("kajuMosaicStage");
    const centerPiece = document.getElementById("kajuCenterPiece");
    const outerPieces = document.querySelectorAll(".kaju-diamond:not(.kaju-piece-center)");
    const varqShines = document.querySelectorAll(".varq-shine");

    if (!stage || prefersReducedMotion) return;

    const offsets = {
      "top-left": { x: -240, y: -210, rotation: -60 },
      "top-right": { x: 240, y: -210, rotation: 60 },
      "bottom-left": { x: -240, y: 210, rotation: 50 },
      "bottom-right": { x: 240, y: 210, rotation: -50 },
      left: { x: -290, y: 0, rotation: -85 },
      right: { x: 290, y: 0, rotation: 85 }
    };

    const tl = gsap.timeline({
      scrollTrigger: {
        trigger: "#kaju-geometric",
        start: "top 68%",
        toggleActions: "play none none reverse"
      }
    });

    outerPieces.forEach((piece, index) => {
      const origin = offsets[piece.dataset.dir] || { x: 0, y: -180, rotation: 45 };
      tl.from(
        piece,
        {
          x: origin.x,
          y: origin.y,
          rotation: origin.rotation,
          opacity: 0,
          scale: 0.5,
          duration: 0.95,
          ease: "power3.out"
        },
        index * 0.08
      );
    });

    tl.fromTo(
      centerPiece,
      { scale: 0.55, rotation: -45, opacity: 0 },
      { scale: 1.08, rotation: 0, opacity: 1, duration: 1.1, ease: "back.out(1.4)" },
      0.25
    );

    // Continuous Silver Varq Sheen
    gsap.fromTo(
      varqShines,
      { xPercent: -125 },
      {
        xPercent: 145,
        duration: 2.2,
        stagger: 0.16,
        repeat: -1,
        repeatDelay: 2.6,
        ease: "power2.inOut"
      }
    );
  }

  /**
   * 7. INGREDIENT STORY SECTION
   */
  function initIngredientsAnimation() {
    const stage = document.getElementById("ingredientsOrbitStage");
    const core = document.getElementById("ingredientsCore");
    const cards = document.querySelectorAll(".ingredient-card");

    if (!stage || prefersReducedMotion) return;

    const originMap = {
      tl: { x: -120, y: -90 },
      tr: { x: 0, y: -130 },
      ml: { x: 120, y: -90 },
      mr: { x: -120, y: 90 },
      bl: { x: 0, y: 130 },
      br: { x: 120, y: 90 }
    };

    const tl = gsap.timeline({
      scrollTrigger: {
        trigger: "#ingredients",
        start: "top 66%",
        toggleActions: "play none none reverse"
      }
    });

    cards.forEach((card, idx) => {
      const dir = originMap[card.dataset.origin] || { x: 0, y: 60 };
      tl.from(
        card,
        {
          x: dir.x,
          y: dir.y,
          opacity: 0,
          scale: 0.82,
          duration: 0.85,
          ease: "power3.out"
        },
        idx * 0.1
      );
    });

    tl.from(
      core,
      {
        scale: 0.55,
        opacity: 0,
        duration: 1.05,
        ease: "back.out(1.3)"
      },
      0.15
    );
  }

  /**
   * 8. OUR STORY, FESTIVE COLLECTION, TESTIMONIALS & FOOTER REVEALS
   */
  function initEditorialAndFooterAnimations() {
    createAmbientGoldCanvas("festiveParticlesCanvas", 48);

    if (prefersReducedMotion) return;

    // Our Story Parallax & Pillar Stagger
    gsap.from(".story-arch-frame", {
      scale: 0.92,
      opacity: 0,
      duration: 1,
      ease: "power2.out",
      scrollTrigger: { trigger: "#our-story", start: "top 72%" }
    });

    gsap.to(".story-main-img", {
      scale: 1.12,
      ease: "none",
      scrollTrigger: {
        trigger: ".story-arch-frame",
        start: "top bottom",
        end: "bottom top",
        scrub: true
      }
    });

    gsap.from(".story-pillar", {
      x: 42,
      opacity: 0,
      duration: 0.75,
      stagger: 0.16,
      ease: "power3.out",
      scrollTrigger: { trigger: ".story-pillars", start: "top 78%" }
    });

    // Festive Box 3D Rotation & Card Stagger
    gsap.to("#festiveBoxRotator", {
      rotateY: 8,
      rotateX: -4,
      y: -12,
      duration: 4.5,
      repeat: -1,
      yoyo: true,
      ease: "sine.inOut"
    });

    gsap.from(".festive-card", {
      y: 40,
      opacity: 0,
      duration: 0.75,
      stagger: 0.12,
      ease: "power3.out",
      scrollTrigger: { trigger: ".festive-cards-grid", start: "top 78%" }
    });

    // Testimonials Reveal
    gsap.from(".testimonial-card", {
      y: 36,
      opacity: 0,
      duration: 0.8,
      stagger: 0.14,
      ease: "power3.out",
      scrollTrigger: { trigger: ".testimonials-grid", start: "top 80%" }
    });

    // Footer Stagger Reveal
    gsap.from(".footer-inner > div", {
      y: 32,
      opacity: 0,
      duration: 0.75,
      stagger: 0.12,
      ease: "power2.out",
      scrollTrigger: { trigger: "#contact", start: "top 85%" }
    });

    // Global Scroll Progress Bar
    const progressBar = document.getElementById("scrollProgressBar");
    if (progressBar) {
      gsap.to(progressBar, {
        scaleX: 1,
        ease: "none",
        scrollTrigger: {
          trigger: document.body,
          start: "top top",
          end: "bottom bottom",
          scrub: true
        }
      });
    }
  }

  /**
   * Initialize all animation choreography cleanly
   */
  function initAllAnimations() {
    initPreloader(() => {
      initHeroAnimations();
      initLadduExplosion();
      initChashniExperience();
      initJalebiSpiral();
      initSignatureSweetsGallery();
      initKajuGeometric();
      initIngredientsAnimation();
      initEditorialAndFooterAnimations();
      ScrollTrigger.refresh();
    });

    window.addEventListener("load", () => {
      ScrollTrigger.refresh();
    });

    window.addEventListener("pagehide", () => {
      activeObservers.forEach((obs) => obs.disconnect());
      activeRafs.forEach((id) => cancelAnimationFrame(id));
      ScrollTrigger.getAll().forEach((st) => st.kill());
    });
  }

  window.MithaasAnimations = { initAllAnimations };
})();
