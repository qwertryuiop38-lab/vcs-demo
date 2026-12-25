// Vanasthali Convent School V2 — Interactive Logic, EN/HI Toggle & Safe Demo Preview
document.addEventListener("DOMContentLoaded", () => {
  const toastEl = document.getElementById("toast");
  let toastTimer;

  const showToast = (msg) => {
    toastEl.textContent = msg;
    toastEl.classList.add("show");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => toastEl.classList.remove("show"), 2400);
  };

  // 1. Live Office Open/Closed Indicator (Mon-Sat, 8:00 AM - 2:30 PM IST)
  const officeStatus = document.getElementById("officeStatus");
  const officeStatusText = document.getElementById("officeStatusText");

  const updateOfficeStatus = () => {
    const now = new Date();
    const day = now.getDay(); // 0 = Sun
    const minutes = now.getHours() * 60 + now.getMinutes();
    const isOpen = day >= 1 && day <= 6 && minutes >= 480 && minutes <= 870;

    officeStatus.classList.toggle("open", isOpen);
    officeStatus.classList.toggle("closed", !isOpen);
    officeStatusText.textContent = isOpen
      ? "Office Open Now (8:00 AM – 2:30 PM)"
      : "Office Closed • Opens Mon–Sat 8:00 AM";
  };
  updateOfficeStatus();

  // 2. English / Hindi Live Switcher
  const i18n = {
    en: {
      topMedium: "RBSE • English & Hindi Medium",
      schoolName: "Vanasthali Convent School",
      schoolSub: "Nursery to 12th (Science & Arts) • RBSE",
      navNotices: "Notices",
      navAcademics: "Streams",
      navGallery: "Campus",
      navFaq: "FAQ",
      navContact: "Contact",
      navApply: "Admission Enquiry",
      tickerLabel: "LIVE",
      tick1: "Admissions Open for Session 2026–27 (Nursery to 12th — Science & Arts)",
      tick2: "Separate Dedicated Wings for RBSE English & Hindi Medium",
      tick3: "Parents-Only Digital Notice Board & Safe WhatsApp Enquiry Preview",
      heroBadge1: "RBSE Affiliated",
      heroBadge2: "English & Hindi Medium",
      heroBadge3: "5,000+ Students",
      heroTitle: "Discipline, Values & Academic Excellence Under One Roof",
      heroDesc: "Trusted by thousands of families, Vanasthali Convent School delivers complete RBSE education from Nursery to Class 12th (Science & Arts) with strong faculty, practical labs, and a safe campus.",
      heroCta1: "Apply for Admission →",
      heroCta2: "Check Notices",
      portalLabel: "SCHOOL PORTAL PREVIEW",
      portalTitle: "Session 2026–27 At A Glance",
      hf1t: "Dual Medium Classes",
      hf1d: "English & Hindi Medium separate batches",
      hf2t: "Science & Arts Streams",
      hf2d: "PCM, PCB & Humanities for Class 11th–12th",
      hf3t: "Parents-First Portal",
      hf3d: "Zero distracting feeds or games — only real school info",
      stat1: "Students Enrolled",
      stat2Val: "Nursery–12th",
      stat2: "Complete Schooling",
      stat3Val: "2 Mediums",
      stat3: "English & Hindi",
      stat4Val: "Sci & Arts",
      stat4: "Senior Secondary",
      qtNotices: "Notices",
      qtStreams: "Streams",
      qtCampus: "Campus",
      qtFacilities: "Facilities",
      qtApply: "Admission",
      qtFaq: "Parent FAQ",
      noticeTag: "Digital Notice Board",
      noticeHeading: "Latest Circulars, Exams & Holidays",
      noticeSub: "Search or filter by category — click any card to read and copy the full circular.",
      acadTag: "Academic Explorer",
      acadHeading: "Explore Wings & Streams (Nursery to 12th)",
      acadSub: "Click any wing or stream tab to inspect mediums, subjects, and study focus.",
      galTag: "Virtual Campus Preview",
      galHeading: "Designed for Real Campus Photos",
      galSub: "Official school photos will replace these slots after approval. Tap any card to preview.",
      facTag: "Campus Facilities",
      facHeading: "Safe & Complete Learning Environment",
      admTag: "Online Admission Enquiry",
      admHeading: "Apply for Session 2026–27 in 1 Minute",
      admSub: "Fill the form to generate a clean WhatsApp message. In Demo V2.0, a safe preview popup opens first.",
      docHeading: "Required Documents Checklist",
      formTitle: "Admission Enquiry Form",
      formBtn: "Preview & Send on WhatsApp →",
      faqTag: "Parent & School FAQ",
      faqHeading: "Frequently Asked Questions",
      contactTag: "Contact & Location",
      contactHeading: "Visit Vanasthali Convent School"
    },
    hi: {
      topMedium: "RBSE • अंग्रेज़ी और हिंदी माध्यम",
      schoolName: "वनस्थली कॉन्वेंट स्कूल",
      schoolSub: "नर्सरी से 12वीं (विज्ञान और कला) • RBSE",
      navNotices: "नोटिस",
      navAcademics: "संकाय",
      navGallery: "कैंपस",
      navFaq: "सवाल",
      navContact: "संपर्क",
      navApply: "प्रवेश पूछताछ",
      tickerLabel: "लाइव",
      tick1: "सत्र 2026–27 के लिए प्रवेश प्रारंभ (नर्सरी से 12वीं — विज्ञान और कला)",
      tick2: "RBSE अंग्रेज़ी और हिंदी माध्यम के लिए अलग-अलग कक्षाएं",
      tick3: "अभिभावकों के लिए डिजिटल नोटिस बोर्ड और सुरक्षित WhatsApp प्रीव्यू",
      heroBadge1: "RBSE मान्यता प्राप्त",
      heroBadge2: "अंग्रेज़ी व हिंदी माध्यम",
      heroBadge3: "5,000+ विद्यार्थी",
      heroTitle: "अनुशासन, संस्कार और उत्कृष्ट शिक्षा एक ही छत के नीचे",
      heroDesc: "हज़ारों परिवारों के विश्वास के साथ वनस्थली कॉन्वेंट स्कूल नर्सरी से 12वीं (विज्ञान और कला) तक गुणवत्तापूर्ण शिक्षा और सुरक्षित वातावरण प्रदान करता है।",
      heroCta1: "प्रवेश के लिए आवेदन करें →",
      heroCta2: "नोटिस देखें",
      portalLabel: "पोर्टल प्रीव्यू",
      portalTitle: "सत्र 2026–27 की झलक",
      hf1t: "दोनों माध्यम की कक्षाएं",
      hf1d: "अंग्रेज़ी और हिंदी माध्यम के अलग बैच",
      hf2t: "विज्ञान और कला संकाय",
      hf2d: "कक्षा 11वीं–12वीं के लिए साइंस और आर्ट्स",
      hf3t: "अभिभावक-केंद्रित पोर्टल",
      hf3d: "बिना किसी गेम या फालतू फीड के केवल काम की सूचना",
      stat1: "नामांकित विद्यार्थी",
      stat2Val: "नर्सरी–12वीं",
      stat2: "पूर्ण विद्यालय शिक्षा",
      stat3Val: "2 माध्यम",
      stat3: "अंग्रेज़ी व हिंदी",
      stat4Val: "साइंस व आर्ट्स",
      stat4: "उच्च माध्यमिक",
      qtNotices: "नोटिस",
      qtStreams: "संकाय",
      qtCampus: "कैंपस",
      qtFacilities: "सुविधाएं",
      qtApply: "प्रवेश",
      qtFaq: "FAQ",
      noticeTag: "डिजिटल नोटिस बोर्ड",
      noticeHeading: "ताज़ा परिपत्र, परीक्षाएं और अवकाश",
      noticeSub: "खोजें या श्रेणी चुनें — पूरा नोटिस पढ़ने और कॉपी करने के लिए कार्ड पर क्लिक करें।",
      acadTag: "शैक्षणिक विवरण",
      acadHeading: "कक्षाएं और संकाय देखें (नर्सरी से 12वीं)",
      acadSub: "माध्यम, विषय और तैयारी का पैटर्न देखने के लिए किसी भी टैब पर क्लिक करें।",
      galTag: "कैंपस प्रीव्यू",
      galHeading: "असली फ़ोटो के लिए तैयार लेआउट",
      galSub: "अनुमोदन के बाद यहाँ स्कूल की वास्तविक फ़ोटो लगाई जाएंगी। प्रीव्यू के लिए टैप करें।",
      facTag: "विद्यालय सुविधाएं",
      facHeading: "सुरक्षित और संपूर्ण शिक्षण वातावरण",
      admTag: "ऑनलाइन प्रवेश पूछताछ",
      admHeading: "1 मिनट में सत्र 2026–27 की पूछताछ तैयार करें",
      admSub: "फ़ॉर्म भरने पर तैयार WhatsApp संदेश दिखेगा। डेमो मोड में सुरक्षित प्रीव्यू बॉक्स खुलता है।",
      docHeading: "आवश्यक दस्तावेज़ सूची",
      formTitle: "प्रवेश पूछताछ फ़ॉर्म",
      formBtn: "WhatsApp प्रीव्यू देखें →",
      faqTag: "सामान्य प्रश्न",
      faqHeading: "अक्सर पूछे जाने वाले प्रश्न",
      contactTag: "संपर्क और स्थान",
      contactHeading: "वनस्थली कॉन्वेंट स्कूल से जुड़ें"
    }
  };

  const streamData = {
    foundation: {
      title: "Foundation Wing — Nursery to Class 8th",
      badge: "English & Hindi Medium",
      summary: "Strong reading-writing base, spoken English practice, activity-based learning aur regular homework tracking.",
      boxes: [
        { head: "Mediums", text: "RBSE English Medium aur Hindi Medium ke separate sections." },
        { head: "Core Subjects", text: "English, Hindi, Mathematics, EVS/Science, Social Studies & Computer." },
        { head: "Assessment", text: "Weekly oral/written checks, unit tests aur monthly PTM reports." }
      ]
    },
    secondary: {
      title: "Secondary Wing — Class 9th & 10th (RBSE)",
      badge: "Board Exam Focus",
      summary: "Board pattern model papers, concept clarity in Maths & Science, aur extra doubt-clearing sessions.",
      boxes: [
        { head: "Mediums", text: "Dono mediums ke liye dedicated board-oriented batches." },
        { head: "Core Subjects", text: "Mathematics, Science, Social Science, Hindi & English." },
        { head: "Preparation", text: "Chapter-wise tests, practical guidance aur pre-board revision." }
      ]
    },
    science: {
      title: "Senior Secondary — Class 11th & 12th (Science)",
      badge: "PCM / PCB Stream",
      summary: "Board merit ke sath JEE, NEET aur technical foundation ke liye structured lab aur theory support.",
      boxes: [
        { head: "Groups", text: "Physics, Chemistry, Mathematics (PCM) ya Biology (PCB)." },
        { head: "Practicals", text: "Dedicated Physics, Chemistry aur Biology laboratory sessions." },
        { head: "Evaluation", text: "Regular test series, numerical practice aur pre-board exams." }
      ]
    },
    arts: {
      title: "Senior Secondary — Class 11th & 12th (Arts)",
      badge: "Humanities Stream",
      summary: "Civil services, teaching, law aur humanities careers ke liye strong conceptual aur answer-writing training.",
      boxes: [
        { head: "Subjects", text: "History, Geography, Political Science, Hindi/English Literature." },
        { head: "Writing Skill", text: "RBSE map work, structured notes aur regular answer review." },
        { head: "Evaluation", text: "Monthly tests, seminar practice aur pre-board evaluation." }
      ]
    }
  };

  let currentLang = "en";
  const applyLanguage = (lang) => {
    currentLang = lang;
    document.documentElement.lang = lang === "hi" ? "hi" : "en";
    const dict = i18n[lang];

    document.querySelectorAll("[data-i18n]").forEach((el) => {
      const key = el.getAttribute("data-i18n");
      if (dict[key]) el.textContent = dict[key];
    });

    document.querySelectorAll(".lang-btn").forEach((btn) => {
      btn.classList.toggle("active", btn.getAttribute("data-lang") === lang);
    });

    const mobileLangBtn = document.getElementById("mobileLangBtn");
    if (mobileLangBtn) mobileLangBtn.textContent = lang === "en" ? "हिंदी" : "EN";
  };

  document.querySelectorAll(".lang-btn").forEach((btn) => {
    btn.addEventListener("click", () => applyLanguage(btn.getAttribute("data-lang")));
  });

  const mobileLangBtn = document.getElementById("mobileLangBtn");
  if (mobileLangBtn) {
    mobileLangBtn.addEventListener("click", () => {
      applyLanguage(currentLang === "en" ? "hi" : "en");
      showToast(currentLang === "hi" ? "हिंदी मोड सक्रिय" : "English mode active");
    });
  }

  // 3. Mobile Nav Toggle
  const menuToggle = document.getElementById("menuToggle");
  const navLinks = document.getElementById("navLinks");
  menuToggle.addEventListener("click", () => {
    const open = navLinks.classList.toggle("active");
    menuToggle.setAttribute("aria-expanded", String(open));
  });
  navLinks.querySelectorAll("a").forEach((a) => {
    a.addEventListener("click", () => {
      navLinks.classList.remove("active");
      menuToggle.setAttribute("aria-expanded", "false");
    });
  });

  // 4. Notice Search + Category Filter
  const filterBtns = document.querySelectorAll(".filter-btn");
  const noticeCards = document.querySelectorAll(".notice-card");
  const noticeSearch = document.getElementById("noticeSearch");
  const noNoticeMsg = document.getElementById("noNoticeMsg");
  let activeFilter = "all";

  const filterNotices = () => {
    const q = (noticeSearch.value || "").trim().toLowerCase();
    let visible = 0;

    noticeCards.forEach((card) => {
      const cat = card.getAttribute("data-category");
      const text = card.textContent.toLowerCase();
      const match = (activeFilter === "all" || cat === activeFilter) && (!q || text.includes(q));
      card.classList.toggle("hidden", !match);
      if (match) visible++;
    });

    noNoticeMsg.classList.toggle("hidden", visible > 0);
  };

  filterBtns.forEach((btn) => {
    btn.addEventListener("click", () => {
      filterBtns.forEach((b) => b.classList.remove("active"));
      btn.classList.add("active");
      activeFilter = btn.getAttribute("data-filter");
      filterNotices();
    });
  });
  noticeSearch.addEventListener("input", filterNotices);

  // 5. Academic Stream Explorer Tabs
  const streamPanel = document.getElementById("streamPanel");
  const renderStream = (key) => {
    const data = streamData[key] || streamData.foundation;
    streamPanel.innerHTML = `
      <div class="stream-header">
        <h4>${data.title}</h4>
        <span class="stream-pill">${data.badge}</span>
      </div>
      <p style="color:var(--text-muted);font-size:0.94rem;">${data.summary}</p>
      <div class="stream-grid">
        ${data.boxes
          .map((b) => `<div class="stream-box"><strong>${b.head}</strong><p>${b.text}</p></div>`)
          .join("")}
      </div>
    `;
  };
  renderStream("foundation");

  document.querySelectorAll(".tab-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      document.querySelectorAll(".tab-btn").forEach((b) => b.classList.remove("active"));
      btn.classList.add("active");
      renderStream(btn.getAttribute("data-tab"));
    });
  });

  // 6. Modals (Notice, WhatsApp Preview, Gallery Lightbox)
  const openModal = (id) => {
    const el = document.getElementById(id);
    if (el) {
      el.classList.add("open");
      el.setAttribute("aria-hidden", "false");
    }
  };

  const closeAllModals = () => {
    document.querySelectorAll(".modal-backdrop.open").forEach((el) => {
      el.classList.remove("open");
      el.setAttribute("aria-hidden", "true");
    });
  };

  document.querySelectorAll("[data-close]").forEach((btn) => {
    btn.addEventListener("click", closeAllModals);
  });
  document.querySelectorAll(".modal-backdrop").forEach((backdrop) => {
    backdrop.addEventListener("click", (e) => {
      if (e.target === backdrop) closeAllModals();
    });
  });
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") closeAllModals();
  });

  let lastNoticeText = "";
  noticeCards.forEach((card) => {
    card.addEventListener("click", () => {
      const date = card.getAttribute("data-date");
      const title = card.getAttribute("data-title");
      const detail = card.getAttribute("data-detail");
      lastNoticeText = `${title} (${date})\n${detail}`;

      document.getElementById("modalDate").textContent = date;
      document.getElementById("modalTitle").textContent = title;
      document.getElementById("modalDetail").textContent = detail;
      openModal("noticeModal");
    });
  });

  document.getElementById("modalApplyLink").addEventListener("click", closeAllModals);
  document.getElementById("copyNoticeBtn").addEventListener("click", async () => {
    try {
      await navigator.clipboard.writeText(lastNoticeText);
      showToast("Notice text copied!");
    } catch {
      showToast("Copy supported in browser");
    }
  });

  // Gallery Lightbox
  document.querySelectorAll(".gallery-card").forEach((card) => {
    card.addEventListener("click", () => {
      const svg = card.querySelector("svg");
      document.getElementById("galModalTitle").textContent = card.getAttribute("data-label");
      document.getElementById("galModalNote").textContent = card.getAttribute("data-note");
      document.getElementById("galModalArt").innerHTML = svg ? svg.outerHTML : "";
      openModal("galleryModal");
    });
  });

  // 7. Safe Demo Mode WhatsApp Enquiry Preview
  const admissionForm = document.getElementById("admissionForm");
  const formError = document.getElementById("formError");
  const waPreviewText = document.getElementById("waPreviewText");

  admissionForm.addEventListener("submit", (e) => {
    e.preventDefault();
    formError.textContent = "";

    const student = document.getElementById("studentName").value.trim();
    const parent = document.getElementById("parentName").value.trim();
    const phone = document.getElementById("parentPhone").value.trim();
    const cls = document.getElementById("classSelect").value;
    const medium = document.getElementById("mediumSelect").value;
    const notes = document.getElementById("extraNotes").value.trim();

    if (!student || !parent || !phone || !cls || !medium) {
      formError.textContent = "Kripya sabhi zaroori (*) fields bhar dein.";
      return;
    }
    if (!/^[6-9]\d{9}$/.test(phone)) {
      formError.textContent = "Kripya valid 10-digit mobile number dalein.";
      return;
    }

    const message = [
      "*Admission Enquiry — Vanasthali Convent School*",
      "--------------------------------",
      `Student: ${student}`,
      `Parent: ${parent}`,
      `Phone: ${phone}`,
      `Class: ${cls}`,
      `Medium: ${medium}`,
      notes ? `Note: ${notes}` : null,
      "--------------------------------",
      "Demo V2.0 Preview"
    ].filter(Boolean).join("\n");

    waPreviewText.textContent = message;
    openModal("waPreviewModal");
  });

  document.getElementById("copyWaBtn").addEventListener("click", async () => {
    try {
      await navigator.clipboard.writeText(waPreviewText.textContent);
      showToast("WhatsApp message copied!");
    } catch {
      showToast("Copy failed — select text manually");
    }
  });

  // 8. FAQ Accordion
  document.querySelectorAll(".faq-q").forEach((btn) => {
    btn.addEventListener("click", () => {
      const item = btn.parentElement;
      const isOpen = item.classList.toggle("open");
      btn.setAttribute("aria-expanded", String(isOpen));
    });
  });

  // 9. Scroll Reveal + Bottom Nav Active State
  const reveals = document.querySelectorAll(".reveal");
  if ("IntersectionObserver" in window) {
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("visible");
            io.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.1 }
    );
    reveals.forEach((el) => io.observe(el));
  } else {
    reveals.forEach((el) => el.classList.add("visible"));
  }

  const bottomItems = document.querySelectorAll(".mbn-item");
  const sections = ["home", "notices", "academics", "admission", "faq"];
  window.addEventListener("scroll", () => {
    const pos = window.scrollY + 180;
    let activeId = "home";
    sections.forEach((id) => {
      const sec = document.getElementById(id);
      if (sec && sec.offsetTop <= pos) activeId = id;
    });
    bottomItems.forEach((item) => {
      item.classList.toggle("active", item.getAttribute("href") === `#${activeId}`);
    });
  }, { passive: true });
});
