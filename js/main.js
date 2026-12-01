/**
 * MITHAAS – The Art of Indian Sweets
 * Interactive Navigation, Modals, Tasting Box, Form Validation & Image Fallbacks
 */

(function () {
  "use strict";

  const SWEETS_CATALOG = {
    motichoor: {
      badge: "House Icon · Batch #01",
      title: "Motichoor Laddu",
      img: "assets/images/motichoor-laddu-hero.jpg",
      desc: "Hand-dripped micro boondi pearls fried in pure Bilona desi ghee, steeped in Kashmiri saffron syrup, and finished with toasted melon seeds and pistachios.",
      notes: "Saffron, Nutmeg & Desi Ghee",
      shelf: "7 Days (Ambient)",
      basePrice: 720,
      hasWeights: true
    },
    "kaju-katli": {
      badge: "Silver Varq Craft",
      title: "Kaju Katli",
      img: "assets/images/kaju-katli.jpg",
      desc: "Silky W180 Goan cashew fudge slow-folded in sulphur-free cane sugar syrup, rolled to a 4mm jewel profile, and dressed in 99.9% pure edible silver leaf.",
      notes: "Roasted Cashew & Rosewater",
      shelf: "15 Days (Ambient)",
      basePrice: 940,
      hasWeights: true
    },
    "gulab-jamun": {
      badge: "Warm Chashni Classic",
      title: "Gulab Jamun",
      img: "assets/images/gulab-jamun.jpg",
      desc: "Velvety buffalo-milk khoya spheres stuffed with crushed pistachio and saffron, slow-fried to deep mahogany and bathed in warm cardamom-rosewater chashni.",
      notes: "Caramelized Khoya & Rose",
      shelf: "5 Days (Refrigerated)",
      basePrice: 640,
      hasWeights: true
    },
    jalebi: {
      badge: "Dawn-Crisp Spiral",
      title: "Kesar Jalebi",
      img: "assets/images/jalebi.jpg",
      desc: "Naturally fermented for 14 hours and hand-piped through heirloom muslin into sizzling ghee—delivering shattering crispness drenched in saffron nectar.",
      notes: "Tangy Crunch & Saffron",
      shelf: "Best Enjoyed Fresh / 2 Days",
      basePrice: 580,
      hasWeights: true
    },
    rasmalai: {
      badge: "Royal Chilled Delicacy",
      title: "Kesar Rasmalai",
      img: "assets/images/rasmalai.jpg",
      desc: "Cloud-light chhena medallions poached in fragrant syrup and nestled inside slow-reduced saffron rabri with Iranian pistachio slivers.",
      notes: "Velvet Rabri & Green Cardamom",
      shelf: "48 Hours (Chilled)",
      basePrice: 780,
      hasWeights: false,
      fixedLabel: "6 Pieces"
    },
    peda: {
      badge: "Heritage Stamped",
      title: "Mathura Kesar Peda",
      img: "assets/images/peda.jpg",
      desc: "Slow-simmered A2 Gir cow milk mawa hand-rolled and embossed with our heritage lotus crest, dusted with Pampore saffron and crushed elaichi.",
      notes: "Toasted Mawa & Nutmeg",
      shelf: "10 Days (Ambient)",
      basePrice: 690,
      hasWeights: true
    },
    "soan-papdi": {
      badge: "Spun Silk Flakes",
      title: "Artisan Soan Papdi",
      img: "assets/images/soan-papdi.jpg",
      desc: "Hand-pulled caramelized sugar spun into gossamer threads with roasted besan, pure ghee, and crisp California almonds.",
      notes: "Gossamer Crunch & Roasted Gram",
      shelf: "21 Days (Airtight)",
      basePrice: 620,
      hasWeights: true
    },
    "milk-cake": {
      badge: "Alwar Legacy",
      title: "Caramelized Milk Cake",
      img: "assets/images/milk-cake.jpg",
      desc: "Simmered for 5 hours in heavy iron kadhais to achieve its signature dual-tone caramelized amber center and rich granular texture.",
      notes: "Caramelized Milk & Cardamom",
      shelf: "10 Days (Ambient)",
      basePrice: 760,
      hasWeights: true
    }
  };

  const COLLECTIONS_CATALOG = {
    "Diwali Gift Boxes": {
      badge: "Festive Royal Edition",
      title: "Diwali Gift Boxes",
      img: "assets/images/festive-box.jpg",
      desc: "Our signature burgundy velvet 24-piece keepsake trunk curated with Motichoor Laddu, Silver-Varq Kaju Katli, Kesar Peda, and two handcrafted brass diyas.",
      notes: "24 Assorted Pieces + Brass Diyas",
      shelf: "10 Days (Gift Sealed)",
      basePrice: 2400,
      hasWeights: false,
      fixedLabel: "24-Piece Velvet Box"
    },
    "Wedding Hampers": {
      badge: "Bespoke Trousseau",
      title: "Wedding Hampers",
      img: "assets/images/festive-box.jpg",
      desc: "Custom-monogrammed heritage hampers crafted for royal weddings and invitations—filled with dry-fruit barfis, Kaju Katli, and saffron-infused delights.",
      notes: "Custom Gold Foil Monogram Included",
      shelf: "12 Days (Vacuum Sealed)",
      basePrice: 4800,
      hasWeights: false,
      fixedLabel: "36-Piece Royal Trunk"
    },
    "Rakhi Specials": {
      badge: "Sibling Keepsake",
      title: "Rakhi Specials",
      img: "assets/images/peda.jpg",
      desc: "A nostalgic assortment pairing Saffron Peda, Flaky Soan Papdi, and Kaju Katli with an artisanal handwoven thread rakhi and roli-chawal.",
      notes: "Includes Handcrafted Rakhi",
      shelf: "12 Days (Ambient)",
      basePrice: 1450,
      hasWeights: false,
      fixedLabel: "16-Piece Keepsake Box"
    },
    "Celebration Boxes": {
      badge: "Corporate & Milestone",
      title: "Celebration Boxes",
      img: "assets/images/kaju-katli.jpg",
      desc: "Designed for milestones, corporate gifting, and housewarmings—elegantly boxed Indian classics dispatched chilled across India.",
      notes: "Pan-India Express Dispatch",
      shelf: "10 Days (Ambient)",
      basePrice: 1850,
      hasWeights: false,
      fixedLabel: "18-Piece Signature Box"
    }
  };

  const state = {
    tastingBox: [],
    currentModalItem: null,
    currentMultiplier: 1,
    currentPortionLabel: "500g"
  };

  const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  /**
   * Smoothly scrolls to a target selector or Y position via GSAP ScrollToPlugin.
   */
  function smoothScrollTo(target) {
    if (typeof gsap !== "undefined" && !prefersReducedMotion) {
      gsap.to(window, {
        duration: 1.05,
        scrollTo: { y: target, offsetY: 70, autoKill: true },
        ease: "power3.inOut"
      });
    } else {
      if (typeof target === "number") {
        window.scrollTo({ top: target, behavior: "smooth" });
      } else {
        const el = document.querySelector(target);
        if (el) el.scrollIntoView({ behavior: "smooth" });
      }
    }
  }

  /**
   * Sticky Navbar & Scroll-Spy Active Links
   */
  function initNavigation() {
    const navbar = document.getElementById("navbar");
    const navLinks = document.querySelectorAll(".nav-link");
    const mobileLinks = document.querySelectorAll(".mobile-nav-link");
    const footerLinks = document.querySelectorAll(".footer-links-col a[href^='#']");
    const hamburgerBtn = document.getElementById("hamburgerBtn");
    const mobileMenu = document.getElementById("mobileMenu");
    const mobileCloseBtn = document.getElementById("mobileCloseBtn");
    const discoverBtn = document.getElementById("discoverMithaasBtn");
    const backToTopBtn = document.getElementById("backToTopBtn");

    function updateNavbarOnScroll() {
      if (!navbar) return;
      if (window.scrollY > 56) {
        navbar.classList.add("scrolled");
      } else {
        navbar.classList.remove("scrolled");
      }
    }

    window.addEventListener("scroll", updateNavbarOnScroll, { passive: true });
    updateNavbarOnScroll();

    // Active link highlighting via IntersectionObserver
    const sectionIds = ["home", "our-story", "sweets", "collections", "contact"];
    const sectionObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const id = entry.target.id;
            navLinks.forEach((link) => {
              link.classList.toggle("active", link.getAttribute("href") === `#${id}`);
            });
          }
        });
      },
      { rootMargin: "-35% 0px -50% 0px" }
    );

    sectionIds.forEach((id) => {
      const sec = document.getElementById(id);
      if (sec) sectionObserver.observe(sec);
    });

    function closeMobileMenu() {
      if (!mobileMenu || !hamburgerBtn) return;
      mobileMenu.classList.remove("open");
      mobileMenu.setAttribute("aria-hidden", "true");
      hamburgerBtn.setAttribute("aria-expanded", "false");
      document.body.style.overflow = "";
    }

    function openMobileMenu() {
      if (!mobileMenu || !hamburgerBtn) return;
      mobileMenu.classList.add("open");
      mobileMenu.setAttribute("aria-hidden", "false");
      hamburgerBtn.setAttribute("aria-expanded", "true");
      document.body.style.overflow = "hidden";
    }

    if (hamburgerBtn) hamburgerBtn.addEventListener("click", openMobileMenu);
    if (mobileCloseBtn) mobileCloseBtn.addEventListener("click", closeMobileMenu);

    const allNavAnchors = [...navLinks, ...mobileLinks, ...footerLinks];
    allNavAnchors.forEach((anchor) => {
      anchor.addEventListener("click", (e) => {
        const href = anchor.getAttribute("href");
        if (href && href.startsWith("#")) {
          e.preventDefault();
          closeMobileMenu();
          smoothScrollTo(href);
        }
      });
    });

    if (discoverBtn) {
      discoverBtn.addEventListener("click", () => {
        smoothScrollTo("#magic-motichoor");
      });
    }

    if (backToTopBtn) {
      backToTopBtn.addEventListener("click", () => {
        smoothScrollTo(0);
      });
    }
  }

  /**
   * Product & Collection Explore Modal + Curated Tasting Box Drawer
   */
  function initModalsAndTastingBox() {
    const backdrop = document.getElementById("sweetModalBackdrop");
    const closeBtn = document.getElementById("modalCloseBtn");
    const imgEl = document.getElementById("modalSweetImg");
    const badgeEl = document.getElementById("modalSweetBadge");
    const titleEl = document.getElementById("modalSweetTitle");
    const descEl = document.getElementById("modalSweetDesc");
    const notesEl = document.getElementById("modalSweetNotes");
    const shelfEl = document.getElementById("modalSweetShelf");
    const priceEl = document.getElementById("modalSweetPrice");
    const weightWrap = document.getElementById("modalWeightWrap");
    const weightPills = document.querySelectorAll(".weight-pill");
    const addToBoxBtn = document.getElementById("modalAddToBoxBtn");
    const confirmMsg = document.getElementById("modalConfirmMsg");

    const drawer = document.getElementById("tastingDrawer");
    const openDrawerBtn = document.getElementById("openTastingDrawerBtn");
    const closeDrawerBtn = document.getElementById("closeTastingDrawerBtn");
    const tastingList = document.getElementById("tastingList");
    const tastingCount = document.getElementById("tastingCount");
    const tastingTotal = document.getElementById("tastingTotal");
    const conciergeBtn = document.getElementById("requestConciergeBtn");
    const conciergeMsg = document.getElementById("tastingConciergeMsg");

    function updateModalPrice() {
      if (!state.currentModalItem || !priceEl) return;
      const computed = Math.round(state.currentModalItem.basePrice * state.currentMultiplier);
      priceEl.textContent = `₹${computed.toLocaleString("en-IN")}`;
    }

    function openItemModal(item) {
      if (!item || !backdrop) return;
      state.currentModalItem = item;
      state.currentMultiplier = 1;
      state.currentPortionLabel = item.hasWeights ? "500g" : item.fixedLabel;

      if (imgEl) {
        imgEl.src = item.img;
        imgEl.alt = item.title;
      }
      if (badgeEl) badgeEl.textContent = item.badge;
      if (titleEl) titleEl.textContent = item.title;
      if (descEl) descEl.textContent = item.desc;
      if (notesEl) notesEl.textContent = item.notes;
      if (shelfEl) shelfEl.textContent = item.shelf;
      if (confirmMsg) confirmMsg.textContent = "";

      if (weightWrap) {
        weightWrap.style.display = item.hasWeights ? "block" : "none";
      }

      weightPills.forEach((pill) => {
        pill.classList.toggle("active", pill.dataset.label === "500g");
      });

      updateModalPrice();
      backdrop.classList.add("open");
      backdrop.setAttribute("aria-hidden", "false");
    }

    function closeItemModal() {
      if (!backdrop) return;
      backdrop.classList.remove("open");
      backdrop.setAttribute("aria-hidden", "true");
    }

    function renderTastingBox() {
      if (!tastingList || !tastingCount || !tastingTotal) return;

      tastingCount.textContent = String(state.tastingBox.length);

      if (state.tastingBox.length === 0) {
        tastingList.innerHTML =
          '<p class="tasting-empty">Your velvet tasting box is empty. Explore our signature sweets to curate an assortment.</p>';
        tastingTotal.textContent = "₹0";
        return;
      }

      let total = 0;
      tastingList.innerHTML = "";

      state.tastingBox.forEach((entry, index) => {
        total += entry.price;
        const row = document.createElement("div");
        row.className = "tasting-item";

        const info = document.createElement("div");
        const title = document.createElement("strong");
        title.textContent = entry.title;
        const sub = document.createElement("span");
        sub.textContent = `${entry.portion} · ₹${entry.price.toLocaleString("en-IN")}`;
        info.appendChild(title);
        info.appendChild(sub);

        const removeBtn = document.createElement("button");
        removeBtn.type = "button";
        removeBtn.className = "tasting-remove";
        removeBtn.setAttribute("aria-label", `Remove ${entry.title}`);
        removeBtn.textContent = "×";
        removeBtn.addEventListener("click", () => {
          state.tastingBox.splice(index, 1);
          renderTastingBox();
        });

        row.appendChild(info);
        row.appendChild(removeBtn);
        tastingList.appendChild(row);
      });

      tastingTotal.textContent = `₹${total.toLocaleString("en-IN")}`;
    }

    function openDrawer() {
      if (!drawer) return;
      if (conciergeMsg) conciergeMsg.textContent = "";
      drawer.classList.add("open");
      drawer.setAttribute("aria-hidden", "false");
    }

    function closeDrawer() {
      if (!drawer) return;
      drawer.classList.remove("open");
      drawer.setAttribute("aria-hidden", "true");
    }

    // Wire Explore buttons on signature cards
    document.querySelectorAll(".btn-explore").forEach((btn) => {
      btn.addEventListener("click", () => {
        const key = btn.dataset.sweetId;
        if (key && SWEETS_CATALOG[key]) {
          openItemModal(SWEETS_CATALOG[key]);
        }
      });
    });

    // Wire Preview Box buttons on festive cards
    document.querySelectorAll(".btn-collection").forEach((btn) => {
      btn.addEventListener("click", () => {
        const name = btn.dataset.collectionName;
        if (name && COLLECTIONS_CATALOG[name]) {
          openItemModal(COLLECTIONS_CATALOG[name]);
        }
      });
    });

    weightPills.forEach((pill) => {
      pill.addEventListener("click", () => {
        weightPills.forEach((p) => p.classList.remove("active"));
        pill.classList.add("active");
        state.currentMultiplier = parseFloat(pill.dataset.mult || "1");
        state.currentPortionLabel = pill.dataset.label || "500g";
        updateModalPrice();
      });
    });

    if (addToBoxBtn) {
      addToBoxBtn.addEventListener("click", () => {
        if (!state.currentModalItem) return;
        const price = Math.round(state.currentModalItem.basePrice * state.currentMultiplier);
        state.tastingBox.push({
          title: state.currentModalItem.title,
          portion: state.currentPortionLabel,
          price
        });
        renderTastingBox();
        if (confirmMsg) {
          confirmMsg.textContent = `Added ${state.currentModalItem.title} (${state.currentPortionLabel}) to your Tasting Box.`;
        }
      });
    }

    if (closeBtn) closeBtn.addEventListener("click", closeItemModal);
    if (backdrop) {
      backdrop.addEventListener("click", (e) => {
        if (e.target === backdrop) closeItemModal();
      });
    }

    if (openDrawerBtn) openDrawerBtn.addEventListener("click", openDrawer);
    if (closeDrawerBtn) closeDrawerBtn.addEventListener("click", closeDrawer);

    if (conciergeBtn) {
      conciergeBtn.addEventListener("click", () => {
        if (!conciergeMsg) return;
        if (state.tastingBox.length === 0) {
          conciergeMsg.style.color = "#991b1b";
          conciergeMsg.textContent = "Please add at least one sweet or gift box first.";
          return;
        }
        conciergeMsg.style.color = "#166534";
        conciergeMsg.textContent =
          "Thank you! Our Jaipur Atelier concierge will confirm your fresh morning dispatch shortly.";
      });
    }

    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape") {
        closeItemModal();
        closeDrawer();
      }
    });
  }

  /**
   * Newsletter Subscription Form Validation
   */
  function initNewsletterForm() {
    const form = document.getElementById("newsletterForm");
    const emailInput = document.getElementById("newsletterEmail");
    const feedback = document.getElementById("newsletterFeedback");
    const yearSpan = document.getElementById("currentYear");

    if (yearSpan) {
      yearSpan.textContent = String(new Date().getFullYear());
    }

    if (!form || !emailInput || !feedback) return;

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

    form.addEventListener("submit", (e) => {
      e.preventDefault();
      const value = emailInput.value.trim();

      feedback.classList.remove("error", "success");

      if (!value) {
        feedback.classList.add("error");
        feedback.textContent = "Please enter your email address.";
        emailInput.focus();
        return;
      }

      if (!emailRegex.test(value)) {
        feedback.classList.add("error");
        feedback.textContent = "Please enter a valid email address (e.g. name@domain.com).";
        emailInput.focus();
        return;
      }

      feedback.classList.add("success");
      feedback.textContent = "Welcome to the MITHAAS Royal Dispatch. Your invitation is confirmed.";
      form.reset();
    });
  }

  /**
   * Graceful CSS Fallback if any Image Fails to Load
   */
  function initImageFallbacks() {
    document.querySelectorAll("img").forEach((img) => {
      img.addEventListener(
        "error",
        () => {
          const parent = img.parentElement;
          if (!parent || parent.querySelector(".img-fallback-box")) return;
          img.style.display = "none";
          const fallback = document.createElement("div");
          fallback.className = "img-fallback-box";
          fallback.textContent = img.alt || "MITHAAS Signature Sweet";
          parent.appendChild(fallback);
        },
        { once: true }
      );
    });
  }

  /**
   * Bootstrap Everything on DOMContentLoaded
   */
  document.addEventListener("DOMContentLoaded", () => {
    initImageFallbacks();
    initNavigation();
    initModalsAndTastingBox();
    initNewsletterForm();

    if (window.MithaasAnimations && typeof window.MithaasAnimations.initAllAnimations === "function") {
      window.MithaasAnimations.initAllAnimations();
    }
  });
})();
