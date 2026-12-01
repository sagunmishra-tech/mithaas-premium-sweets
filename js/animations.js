/**
 * MITHAAS – The Art of Indian Sweets
 * Enhanced GSAP ScrollTrigger Choreography Directly on Real Photography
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
        duration: 0.6,
        ease: "power2.out",
        onComplete: () => {
          preloader.style.display = "none";
          if (onComplete) onComplete();
        }
      });
    };

    if (document.readyState === "complete") {
      setTimeout(hidePreloader, 300);
    } else {
      window.addEventListener("load", () => setTimeout(hidePreloader, 300), { once: true });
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
   * Ambient gold particle canvas paused automatically when off-screen.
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
      r: 1.1 + Math.random() * 2.5,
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
   * 1. HERO SECTION ANIMATIONS (Real Laddu & Satellite Sweet Medallions)
   */
  function initHeroAnimations() {
    const headlineEl = document.getElementById("heroHeadline");
    const subheadingEl = document.getElementById("heroSubheading");
    const ladduWrapper = document.getElementById("heroLadduWrapper");
    const boondiOrbit = document.getElementById("heroBoondiOrbit");
    const ctaWrap = document.querySelector(".hero-cta-wrap");
    const eyebrow = document.querySelector(".hero-eyebrow");
    const satellites = document.querySelectorAll(".hero-satellite");

    createAmbientGoldCanvas("heroParticlesCanvas", 65);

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
            x: "random(-16, 16)",
            y: "random(-18, 18)",
            scale: "random(0.75, 1.25)",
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
      .from(eyebrow, { opacity: 0, y: 18, duration: 0.65 })
      .from(
        chars,
        {
          opacity: 0,
          y: 36,
          rotateX: -45,
          duration: 0.72,
          stagger: 0.016
        },
        "-=0.4"
      )
      .from(subheadingEl, { opacity: 0, y: 20, duration: 0.7 }, "-=0.45")
      .from(
        ladduWrapper,
        {
          opacity: 0,
          scale: 0.55,
          rotation: -42,
          filter: "brightness(0.5)",
          duration: 1.35,
          ease: "power2.out"
        },
        "-=0.65"
      )
      .from(
        satellites,
        {
          opacity: 0,
          scale: 0.4,
          rotation: -25,
          duration: 0.9,
          stagger: 0.14,
          ease: "back.out(1.4)"
        },
        "-=0.7"
      )
      .from(".hero-float-tag", { opacity: 0, scale: 0.88, duration: 0.7, stagger: 0.14 }, "-=0.65")
      .from(ctaWrap, { opacity: 0, y: 20, duration: 0.65 }, "-=0.5");

    // Continuous subtle spin on the real Laddu photo & golden light beams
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

    gsap.to(".hero-mandala-ring--outer", { rotation: 360, duration: 120, repeat: -1, ease: "none" });
    gsap.to(".hero-mandala-ring--inner", { rotation: -360, duration: 90, repeat: -1, ease: "none" });

    // Gentle floating breath on real-photo satellite medallions
    satellites.forEach((sat, idx) => {
      gsap.to(sat, {
        y: idx % 2 === 0 ? -14 : 14,
        rotation: idx % 2 === 0 ? 8 : -8,
        duration: 3.4 + idx * 0.6,
        repeat: -1,
        yoyo: true,
        ease: "sine.inOut"
      });
    });

    // Scroll-scrubbed real photo zoom & depth separation as user leaves hero
    gsap.to(".hero-laddu-img", {
      scale: 1.16,
      ease: "none",
      scrollTrigger: {
        trigger: "#home",
        start: "top top",
        end: "bottom top",
        scrub: true
      }
    });

    // Desktop Mouse Parallax on Real Pictures
    const heroSection = document.getElementById("home");
    if (heroSection && window.innerWidth >= 900) {
      const quickX = gsap.quickTo(ladduWrapper, "x", { duration: 0.55, ease: "power3.out" });
      const quickY = gsap.quickTo(ladduWrapper, "y", { duration: 0.55, ease: "power3.out" });
      const parallaxEls = heroSection.querySelectorAll("[data-parallax]");

      heroSection.addEventListener("mousemove", (e) => {
        const rect = heroSection.getBoundingClientRect();
        const nx = (e.clientX - rect.left) / rect.width - 0.5;
        const ny = (e.clientY - rect.top) / rect.height - 0.5;

        quickX(nx * 26);
        quickY(ny * 22);

        parallaxEls.forEach((el) => {
          const factor = parseFloat(el.dataset.parallax || "0.04") * 270;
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
   * 2. SPECIAL LADDU EXPLOSION ("Magic of Motichoor")
   * Samples real RGB colors directly from the loaded Motichoor Laddu photograph!
   */
  function initLadduExplosion() {
    const section = document.getElementById("magic-motichoor");
    const stage = document.getElementById("explosionStage");
    const canvas = document.getElementById("ladduExplosionCanvas");
    const ladduCore = document.getElementById("explosionLadduCore");
    const ladduImg = ladduCore ? ladduCore.querySelector("img") : null;
    const flash = document.getElementById("reconstructionFlash");
    const glow = document.getElementById("explosionGlowBackdrop");
    const phaseLabel = document.getElementById("explosionPhaseLabel");
    const progressFill = document.getElementById("explosionProgressFill");
    const replayBtn = document.getElementById("replayExplosionBtn");

    if (!section || !canvas || !ladduCore || prefersReducedMotion) return;

    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const isMobile = window.innerWidth < 768;
    const particleCount = isMobile ? 180 : 360;
    let width = 0;
    let height = 0;

    const sim = {
      burst: 0,
      drift: 0,
      alpha: 0,
      glowPower: 0
    };

    // Build deterministic boondi fragments from the actual Laddu sphere coordinates
    const particles = Array.from({ length: particleCount }, (_, i) => {
      const goldenAngle = i * 2.3999632;
      const normR = Math.sqrt((i + 0.5) / particleCount);
      const sphereR = normR * (isMobile ? 92 : 132);
      const outAngle = goldenAngle + ((i % 7) - 3) * 0.14;
      const outDist = (isMobile ? 145 : 230) + ((i * 41) % 190);

      // Normalized coordinates (0..1) inside the real laddu photo
      const u = 0.5 + Math.cos(goldenAngle) * normR * 0.34;
      const v = 0.5 + Math.sin(goldenAngle) * normR * 0.34;

      return {
        homeX: Math.cos(goldenAngle) * sphereR,
        homeY: Math.sin(goldenAngle) * sphereR,
        targetX: Math.cos(outAngle) * outDist,
        targetY: Math.sin(outAngle) * outDist * 0.72,
        driftPhase: (i * 0.73) % (Math.PI * 2),
        driftAmp: 12 + (i % 15),
        radius: 3.4 + (i % 5) * 1.2,
        u,
        v,
        tone: i % 4 === 0 ? "#FFF3B0" : i % 3 === 0 ? "#FF9F1C" : "#F59E0B",
        highlight: "#FFFBEB",
        shadow: "#9A3412"
      };
    });

    // Sample authentic colors directly from the real Motichoor Laddu photograph
    function sampleColorsFromRealPhoto() {
      if (!ladduImg || !ladduImg.complete || ladduImg.naturalWidth === 0) return;
      try {
        const sampleCanvas = document.createElement("canvas");
        const sSize = 96;
        sampleCanvas.width = sSize;
        sampleCanvas.height = sSize;
        const sCtx = sampleCanvas.getContext("2d");
        if (!sCtx) return;
        sCtx.drawImage(ladduImg, 0, 0, sSize, sSize);
        const imgData = sCtx.getImageData(0, 0, sSize, sSize).data;

        particles.forEach((p) => {
          const px = Math.min(sSize - 1, Math.max(0, Math.floor(p.u * sSize)));
          const py = Math.min(sSize - 1, Math.max(0, Math.floor(p.v * sSize)));
          const idx = (py * sSize + px) * 4;
          const r = imgData[idx];
          const g = imgData[idx + 1];
          const b = imgData[idx + 2];
          // Only adopt sampled tone if it isn't near-black background
          if (r + g + b > 70) {
            p.tone = `rgb(${r}, ${g}, ${b})`;
            p.highlight = `rgb(${Math.min(255, r + 65)}, ${Math.min(255, g + 55)}, ${Math.min(255, b + 35)})`;
            p.shadow = `rgb(${Math.max(0, r - 60)}, ${Math.max(0, g - 50)}, ${Math.max(0, b - 20)})`;
          }
        });
      } catch (_) {
        // Fallback colors already set cleanly
      }
    }

    if (ladduImg) {
      if (ladduImg.complete) {
        sampleColorsFromRealPhoto();
      } else {
        ladduImg.addEventListener("load", sampleColorsFromRealPhoto, { once: true });
      }
    }

    function resizeCanvas() {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = canvas.clientWidth || 680;
      height = canvas.clientHeight || 420;
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    }

    function renderParticles() {
      ctx.clearRect(0, 0, width, height);
      if (sim.alpha <= 0.01) return;

      const cx = width * 0.5;
      const cy = height * 0.5;

      if (sim.glowPower > 0.02) {
        const rad = ctx.createRadialGradient(cx, cy, 10, cx, cy, isMobile ? 160 : 250);
        rad.addColorStop(0, `rgba(255, 240, 194, ${(sim.glowPower * 0.65).toFixed(3)})`);
        rad.addColorStop(0.5, `rgba(248, 210, 106, ${(sim.glowPower * 0.28).toFixed(3)})`);
        rad.addColorStop(1, "rgba(232, 111, 26, 0)");
        ctx.fillStyle = rad;
        ctx.beginPath();
        ctx.arc(cx, cy, isMobile ? 160 : 250, 0, Math.PI * 2);
        ctx.fill();
      }

      ctx.globalAlpha = sim.alpha;

      for (let i = 0; i < particles.length; i++) {
        const p = particles[i];
        const easeBurst = sim.burst;
        const driftWave = Math.sin(sim.drift * Math.PI * 2 + p.driftPhase) * p.driftAmp * easeBurst;
        const driftWaveY = Math.cos(sim.drift * Math.PI * 2 + p.driftPhase) * p.driftAmp * 0.65 * easeBurst;

        const x = cx + p.homeX + (p.targetX - p.homeX) * easeBurst + driftWave;
        const y = cy + p.homeY + (p.targetY - p.homeY) * easeBurst + driftWaveY;

        const grad = ctx.createRadialGradient(
          x - p.radius * 0.3,
          y - p.radius * 0.3,
          p.radius * 0.15,
          x,
          y,
          p.radius
        );
        grad.addColorStop(0, p.highlight);
        grad.addColorStop(0.45, p.tone);
        grad.addColorStop(1, p.shadow);

        ctx.beginPath();
        ctx.arc(x, y, p.radius, 0, Math.PI * 2);
        ctx.fillStyle = grad;
        ctx.fill();
      }

      ctx.globalAlpha = 1;
    }

    resizeCanvas();
    window.addEventListener("resize", resizeCanvas, { passive: true });

    const phases = [
      { at: 0, text: "01 · Sacred Awakening" },
      { at: 0.18, text: "02 · Kinetic Tremor" },
      { at: 0.32, text: "03 · Boondi Dispersion" },
      { at: 0.54, text: "04 · Golden Suspension" },
      { at: 0.72, text: "05 · Radiant Reconstruction" }
    ];

    const tl = gsap.timeline({
      scrollTrigger: {
        trigger: section,
        start: "top top",
        end: isMobile ? "+=1400" : "+=2400",
        scrub: 1,
        pin: stage,
        anticipatePin: 1,
        invalidateOnRefresh: true,
        onUpdate: (self) => {
          const p = self.progress;
          if (progressFill) progressFill.style.transform = `scaleX(${p.toFixed(3)})`;
          if (phaseLabel) {
            let current = phases[0].text;
            for (const item of phases) {
              if (p >= item.at) current = item.text;
            }
            if (phaseLabel.textContent !== current) {
              phaseLabel.textContent = current;
            }
          }
        }
      },
      onUpdate: renderParticles
    });

    tl.fromTo(
      ladduCore,
      { scale: 0.68, rotateY: -60, rotateZ: -20, opacity: 0.8 },
      { scale: 1.06, rotateY: 28, rotateZ: 12, opacity: 1, duration: 1.4, ease: "power2.out" }
    )
      .to(ladduCore, {
        x: 7,
        y: -5,
        rotation: 4,
        duration: 0.12,
        repeat: 7,
        yoyo: true,
        ease: "none"
      })
      .set(ladduCore, { x: 0, y: 0 })
      .to(sim, { alpha: 1, duration: 0.35, ease: "power1.in" }, "-=0.1")
      .to(ladduCore, { opacity: 0, scale: 0.45, duration: 0.45, ease: "power2.in" }, "<")
      .to(sim, { burst: 1, duration: 1.6, ease: "power3.out" }, "<0.1")
      .to(glow, { opacity: 0.9, scale: 1.22, duration: 1.4 }, "<")
      .to(sim, { drift: 1, duration: 1.5, ease: "none" })
      .to(sim, { burst: 0, glowPower: 1, duration: 1.7, ease: "power3.inOut" })
      .to(
        ladduCore,
        { opacity: 1, scale: 1.08, rotateY: 0, rotateZ: 0, duration: 0.85, ease: "power2.out" },
        "-=0.75"
      )
      .to(flash, { opacity: 0.95, scale: 1.35, duration: 0.45, ease: "power2.out" }, "-=0.6")
      .to(sim, { alpha: 0, glowPower: 0.35, duration: 0.55 }, "-=0.35")
      .to(flash, { opacity: 0, scale: 1.7, duration: 0.7, ease: "power2.out" }, "-=0.3")
      .to(ladduCore, { scale: 1, duration: 0.4 });

    if (replayBtn) {
      replayBtn.addEventListener("click", () => {
        const st = tl.scrollTrigger;
        if (!st) return;
        gsap.to(window, {
          scrollTo: { y: st.start, autoKill: false },
          duration: 0.55,
          ease: "power2.out",
          onComplete: () => {
            gsap.to(window, {
              scrollTo: { y: st.end - 40, autoKill: false },
              duration: 4.5,
              ease: "power1.inOut"
            });
          }
        });
      });
    }
  }

  /**
   * 3. CHASHNI EXPERIENCE (SVG Liquid Syrup Ripple Directly on Real Gulab Jamun Photo)
   */
  function initChashniExperience() {
    const stage = document.getElementById("chashniStage");
    const stream = document.getElementById("chashniStreamPath");
    const sheen = document.getElementById("chashniStreamSheen");
    const vessel = document.getElementById("gulabJamunVessel");
    const realImg = document.getElementById("gulabJamunRealImg");
    const displace = document.getElementById("chashniDisplace");
    const turbulence = document.getElementById("chashniTurbulence");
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
        { scaleY: 1, opacity: 1, duration: 0.85, ease: "power2.inOut" }
      )
        .to(vessel, { y: 18, scale: 0.97, duration: 0.7, ease: "sine.inOut" }, "-=0.35");

      if (displace && turbulence) {
        tl.fromTo(
          displace,
          { attr: { scale: 0 } },
          { attr: { scale: 18 }, duration: 0.45, ease: "power2.out" },
          "-=0.5"
        )
          .to(
            turbulence,
            { attr: { baseFrequency: "0.008 0.018" }, duration: 0.8, ease: "sine.inOut" },
            "<"
          )
          .to(displace, { attr: { scale: 0 }, duration: 0.8, ease: "power2.inOut" });
      }

      tl.fromTo(
        ripples,
        { scale: 0.35, opacity: 0.9 },
        { scale: 1.45, opacity: 0, duration: 1.1, stagger: 0.18, ease: "power1.out" },
        "-=1.1"
      )
        .fromTo(
          gloss,
          { xPercent: -120 },
          { xPercent: 140, duration: 1.15, ease: "power2.inOut" },
          "-=0.9"
        )
        .to(vessel, { y: 0, scale: 1, duration: 0.85, ease: "elastic.out(1, 0.55)" }, "-=0.45")
        .to([stream, sheen], { opacity: 0.25, duration: 0.7 }, "-=0.3");

      return tl;
    }

    ScrollTrigger.create({
      trigger: "#chashni-experience",
      start: "top 65%",
      once: true,
      onEnter: () => buildChashniTimeline()
    });

    // Scroll-scrubbed real photo zoom inside arched frame
    if (realImg) {
      gsap.fromTo(
        realImg,
        { scale: 1 },
        {
          scale: 1.12,
          ease: "none",
          scrollTrigger: {
            trigger: "#chashni-experience",
            start: "top bottom",
            end: "bottom top",
            scrub: true
          }
        }
      );
    }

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
   * 4. JALEBI SPIRAL ANIMATION (Real Photo Clip-Path Reveal + Scrubbed Spin)
   */
  function initJalebiSpiral() {
    const section = document.getElementById("jalebi-spiral");
    const spiralPath = document.getElementById("jalebiSpiralPath");
    const highlightPath = document.getElementById("jalebiHighlightPath");
    const wrapper = document.getElementById("jalebiSpiralWrapper");
    const jalebiPhoto = document.querySelector(".jalebi-photo");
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

    tl.fromTo(
      wrapper,
      { clipPath: "circle(10% at 50% 50%)", scale: 0.85 },
      { clipPath: "circle(72% at 50% 50%)", scale: 1, duration: 1.4, ease: "power3.out" }
    )
      .to(spiralPath, { strokeDashoffset: 0, duration: 1.8, ease: "power2.inOut" }, "<0.1")
      .to(highlightPath, { strokeDashoffset: 0, duration: 1.5, ease: "power2.inOut" }, "-=1.35")
      .fromTo(
        jalebiPhoto,
        { scale: 1.24, filter: "brightness(0.75) saturate(1.1)" },
        { scale: 1.05, filter: "brightness(1.04) saturate(1.15)", duration: 1.4, ease: "power2.out" },
        "<0.1"
      );

    // Continuous slow rotation of real Jalebi photo & counter-rotating rings
    gsap.to(wrapper, { rotation: 360, duration: 50, repeat: -1, ease: "none" });
    gsap.to(".jalebi-ring--cw", { rotation: 360, duration: 36, repeat: -1, ease: "none" });
    gsap.to(".jalebi-ring--ccw", { rotation: -360, duration: 44, repeat: -1, ease: "none" });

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

    gsap.to(drops, {
      y: 440,
      opacity: 0,
      duration: 2.4,
      stagger: { each: 0.45, repeat: -1 },
      ease: "power1.in"
    });
  }

  /**
   * 5. SIGNATURE SWEETS HORIZONTAL GALLERY (Real-Image Parallax + 3D Card Tilt)
   */
  function initSignatureSweetsGallery() {
    const section = document.getElementById("sweets");
    const pinWrap = document.getElementById("sweetsHorizontalPin");
    const track = document.getElementById("sweetsTrack");
    const cards = document.querySelectorAll(".sweet-card");

    if (!section || !pinWrap || !track || prefersReducedMotion) return;

    const mm = gsap.matchMedia();

    mm.add("(min-width: 901px)", () => {
      const getScrollDist = () => Math.max(0, track.scrollWidth - window.innerWidth + 80);

      const horizTween = gsap.to(track, {
        x: () => -getScrollDist(),
        ease: "none",
        scrollTrigger: {
          trigger: pinWrap,
          start: "top 10%",
          end: () => `+=${getScrollDist()}`,
          pin: true,
          scrub: 1,
          invalidateOnRefresh: true,
          anticipatePin: 1
        }
      });

      // Counter-parallax directly on each card's real photograph while scrolling horizontally
      document.querySelectorAll(".sweet-img-wrap img").forEach((img) => {
        gsap.fromTo(
          img,
          { xPercent: -6 },
          {
            xPercent: 6,
            ease: "none",
            scrollTrigger: {
              trigger: img.closest(".sweet-card"),
              containerAnimation: horizTween,
              start: "left right",
              end: "right left",
              scrub: true
            }
          }
        );
      });

      // Subtle 3D tilt on card hover
      cards.forEach((card) => {
        card.addEventListener("mousemove", (e) => {
          const rect = card.getBoundingClientRect();
          const rx = ((e.clientY - rect.top) / rect.height - 0.5) * -10;
          const ry = ((e.clientX - rect.left) / rect.width - 0.5) * 10;
          gsap.to(card, {
            rotateX: rx,
            rotateY: ry,
            transformPerspective: 900,
            duration: 0.4,
            ease: "power2.out"
          });
        });
        card.addEventListener("mouseleave", () => {
          gsap.to(card, {
            rotateX: 0,
            rotateY: 0,
            duration: 0.6,
            ease: "power3.out"
          });
        });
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
   * 6. KAJU KATLI GEOMETRIC SECTION (Real-Photo Diamond Mosaic)
   */
  function initKajuGeometric() {
    const stage = document.getElementById("kajuMosaicStage");
    const centerPiece = document.getElementById("kajuCenterPiece");
    const outerPieces = document.querySelectorAll(".kaju-diamond:not(.kaju-piece-center)");
    const varqShines = document.querySelectorAll(".varq-shine");

    if (!stage || prefersReducedMotion) return;

    const offsets = {
      "top-left": { x: -240, y: -210, rotation: -65 },
      "top-right": { x: 240, y: -210, rotation: 65 },
      "bottom-left": { x: -240, y: 210, rotation: 55 },
      "bottom-right": { x: 240, y: 210, rotation: -55 },
      left: { x: -290, y: 0, rotation: -90 },
      right: { x: 290, y: 0, rotation: 90 }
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
          scale: 0.42,
          duration: 0.95,
          ease: "power3.out"
        },
        index * 0.08
      );
    });

    tl.fromTo(
      centerPiece,
      { scale: 0.5, rotation: -45, opacity: 0 },
      { scale: 1.08, rotation: 0, opacity: 1, duration: 1.15, ease: "back.out(1.4)" },
      0.25
    );

    gsap.fromTo(
      varqShines,
      { xPercent: -125 },
      {
        xPercent: 145,
        duration: 2.2,
        stagger: 0.16,
        repeat: -1,
        repeatDelay: 2.5,
        ease: "power2.inOut"
      }
    );
  }

  /**
   * 7. INGREDIENT STORY SECTION (Real-Photo Medallions Converging)
   */
  function initIngredientsAnimation() {
    const stage = document.getElementById("ingredientsOrbitStage");
    const core = document.getElementById("ingredientsCore");
    const cards = document.querySelectorAll(".ingredient-card");

    if (!stage || prefersReducedMotion) return;

    const originMap = {
      tl: { x: -130, y: -90 },
      tr: { x: 0, y: -140 },
      ml: { x: 130, y: -90 },
      mr: { x: -130, y: 90 },
      bl: { x: 0, y: 140 },
      br: { x: 130, y: 90 }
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
      const thumb = card.querySelector(".ing-thumb img");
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
      if (thumb) {
        tl.from(
          thumb,
          { rotation: idx % 2 === 0 ? -90 : 90, scale: 1.35, duration: 0.95, ease: "power2.out" },
          idx * 0.1
        );
      }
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

    // Our Story Editorial Curtain Reveal + Dual-Photo Parallax
    const storyFrame = document.getElementById("storyArchFrame");
    const storyInset = document.getElementById("storyInsetPhoto");

    if (storyFrame) {
      gsap.fromTo(
        storyFrame,
        { clipPath: "inset(18% 0% 18% 0% round 260px 260px 32px 32px)", opacity: 0.3 },
        {
          clipPath: "inset(0% 0% 0% 0% round 260px 260px 32px 32px)",
          opacity: 1,
          duration: 1.2,
          ease: "power3.out",
          scrollTrigger: { trigger: "#our-story", start: "top 72%" }
        }
      );
    }

    gsap.to(".story-main-img", {
      scale: 1.14,
      ease: "none",
      scrollTrigger: {
        trigger: ".story-arch-frame",
        start: "top bottom",
        end: "bottom top",
        scrub: true
      }
    });

    if (storyInset) {
      gsap.fromTo(
        storyInset,
        { y: 40, scale: 0.85, opacity: 0 },
        {
          y: -30,
          scale: 1,
          opacity: 1,
          ease: "none",
          scrollTrigger: {
            trigger: "#our-story",
            start: "top bottom",
            end: "bottom top",
            scrub: true
          }
        }
      );
    }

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

    gsap.from(".testimonial-card", {
      y: 36,
      opacity: 0,
      duration: 0.8,
      stagger: 0.14,
      ease: "power3.out",
      scrollTrigger: { trigger: ".testimonials-grid", start: "top 80%" }
    });

    gsap.from(".footer-inner > div", {
      y: 32,
      opacity: 0,
      duration: 0.75,
      stagger: 0.12,
      ease: "power2.out",
      scrollTrigger: { trigger: "#contact", start: "top 85%" }
    });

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
