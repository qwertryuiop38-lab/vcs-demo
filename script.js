// =========================================================
// CONFIGURATION: Approval ke baad yahan official school number dalein
// Format: 91 + 10-digit WhatsApp number (bina + ya space ke)
// =========================================================
const SCHOOL_WHATSAPP_NUMBER = "919999999999";

document.addEventListener("DOMContentLoaded", () => {
  // 1. Mobile Navigation Menu Toggle
  const menuToggle = document.getElementById("menuToggle");
  const navLinks = document.getElementById("navLinks");

  menuToggle.addEventListener("click", () => {
    const isOpen = navLinks.classList.toggle("active");
    menuToggle.setAttribute("aria-expanded", String(isOpen));
  });

  navLinks.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => {
      navLinks.classList.remove("active");
      menuToggle.setAttribute("aria-expanded", "false");
    });
  });

  // 2. Animated 5,000+ Students Counter
  const counters = document.querySelectorAll(".counter");
  let counterStarted = false;

  const runCounters = () => {
    counters.forEach((counter) => {
      const target = Number(counter.getAttribute("data-target"));
      const duration = 1400;
      const startTime = performance.now();

      const updateCount = (now) => {
        const progress = Math.min((now - startTime) / duration, 1);
        const value = Math.floor(progress * target);
        counter.textContent = value.toLocaleString("en-IN");
        if (progress < 1) {
          requestAnimationFrame(updateCount);
        } else {
          counter.textContent = target.toLocaleString("en-IN");
        }
      };
      requestAnimationFrame(updateCount);
    });
  };

  const statsGrid = document.querySelector(".stats-grid");
  if (statsGrid && "IntersectionObserver" in window) {
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0].isIntersecting && !counterStarted) {
          counterStarted = true;
          runCounters();
          observer.disconnect();
        }
      },
      { threshold: 0.3 }
    );
    observer.observe(statsGrid);
  } else {
    runCounters();
  }

  // 3. Notice Board Category Filter
  const filterBtns = document.querySelectorAll(".filter-btn");
  const noticeCards = document.querySelectorAll(".notice-card");

  filterBtns.forEach((btn) => {
    btn.addEventListener("click", () => {
      filterBtns.forEach((b) => b.classList.remove("active"));
      btn.classList.add("active");

      const selected = btn.getAttribute("data-filter");
      noticeCards.forEach((card) => {
        const match = selected === "all" || card.getAttribute("data-category") === selected;
        card.classList.toggle("hidden", !match);
      });
    });
  });

  // 4. Notice Full-Detail Modal
  const modal = document.getElementById("noticeModal");
  const modalDate = document.getElementById("modalDate");
  const modalTitle = document.getElementById("modalTitle");
  const modalDetail = document.getElementById("modalDetail");
  const modalClose = document.getElementById("modalClose");
  const modalActionBtn = document.getElementById("modalActionBtn");

  const closeModal = () => {
    modal.classList.remove("open");
    modal.setAttribute("aria-hidden", "true");
  };

  noticeCards.forEach((card) => {
    card.addEventListener("click", () => {
      modalDate.textContent = card.getAttribute("data-date");
      modalTitle.textContent = card.getAttribute("data-title");
      modalDetail.textContent = card.getAttribute("data-detail");
      modal.classList.add("open");
      modal.setAttribute("aria-hidden", "false");
    });
  });

  modalClose.addEventListener("click", closeModal);
  modalActionBtn.addEventListener("click", closeModal);
  modal.addEventListener("click", (e) => {
    if (e.target === modal) closeModal();
  });
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && modal.classList.contains("open")) closeModal();
  });

  // 5. WhatsApp Admission Enquiry Form
  const admissionForm = document.getElementById("admissionForm");
  const formError = document.getElementById("formError");

  admissionForm.addEventListener("submit", (e) => {
    e.preventDefault();
    formError.textContent = "";

    const studentName = document.getElementById("studentName").value.trim();
    const parentName = document.getElementById("parentName").value.trim();
    const parentPhone = document.getElementById("parentPhone").value.trim();
    const selectedClass = document.getElementById("classSelect").value;
    const selectedMedium = document.getElementById("mediumSelect").value;
    const extraNotes = document.getElementById("extraNotes").value.trim();

    if (!studentName || !parentName || !parentPhone || !selectedClass || !selectedMedium) {
      formError.textContent = "Kripya sabhi zaroori (*) fields bhar dein.";
      return;
    }

    if (!/^[6-9]\d{9}$/.test(parentPhone)) {
      formError.textContent = "Kripya valid 10-digit Indian mobile number dalein.";
      return;
    }

    const lines = [
      "*New Admission Enquiry — Vanasthali Convent School*",
      "-----------------------------------",
      `*Student Name:* ${studentName}`,
      `*Father / Guardian:* ${parentName}`,
      `*Mobile Number:* ${parentPhone}`,
      `*Class Applying For:* ${selectedClass}`,
      `*Preferred Medium:* ${selectedMedium}`,
      extraNotes ? `*Area / Query:* ${extraNotes}` : null,
      "-----------------------------------",
      "Sent via Vanasthali Convent School Website"
    ].filter(Boolean);

    const whatsappUrl = `https://wa.me/${SCHOOL_WHATSAPP_NUMBER}?text=${encodeURIComponent(lines.join("\n"))}`;
    window.open(whatsappUrl, "_blank", "noopener");
  });
});