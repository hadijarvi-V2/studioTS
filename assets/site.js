/* Studio Tassawur — Shared Navigation, Animations & Editable Config */

const STUDIO_CONFIG = {
  // Replace these placeholders with your actual Gumroad & Google Form URLs later
  gumroadProfileUrl: "https://gumroad.com",
  gumroadLibraryUrl: "https://app.gumroad.com/library",
  photowalkGoogleFormEmbedUrl: "https://docs.google.com/forms/d/e/YOUR_FORM_ID/viewform?embedded=true",
  wallpaperPacks: [
    {
      id: "pack-01",
      series: "EDITION 01 // NOCTURNE",
      title: "Monolith & Mist",
      price: "FREE — $0+",
      gumroadUrl: "https://gumroad.com",
      previewImage: "",
      specs: "12 Wallpapers · 4K Desktop & Mobile · ZIP",
      description: "High-contrast architectural silhouettes, rain-slicked concrete, and quiet nocturnal studies graded in deep shadow.",
      palette: ["#0A0A0A", "#700606", "#B0B0B0"]
    },
    {
      id: "pack-02",
      series: "EDITION 02 // RISOGRAPH",
      title: "Ochre & Grain",
      price: "FREE — $0+",
      gumroadUrl: "https://gumroad.com",
      previewImage: "",
      specs: "10 Wallpapers · 4K Desktop & Mobile · ZIP",
      description: "Warm amber street light studies and textured halftone compositions inspired by tactile printmaking.",
      palette: ["#0A0A0A", "#A9791B", "#EAE8E3"]
    },
    {
      id: "pack-03",
      series: "EDITION 03 // STILLNESS",
      title: "Silver Gelatin",
      price: "FREE — $0+",
      gumroadUrl: "https://gumroad.com",
      previewImage: "",
      specs: "14 Wallpapers · 4K Desktop & Mobile · ZIP",
      description: "Minimalist monochrome frames exploring negative space, fog, and subtle tonal transitions.",
      palette: ["#0A0A0A", "#4A4A4A", "#B0B0B0"]
    }
  ]
};

document.addEventListener("DOMContentLoaded", () => {
  const toggleBtn = document.querySelector(".nav-toggle");
  const navLinks = document.querySelector(".nav-links");
  if (toggleBtn && navLinks) {
    toggleBtn.addEventListener("click", () => {
      const isOpen = navLinks.classList.toggle("open");
      toggleBtn.setAttribute("aria-expanded", String(isOpen));
      toggleBtn.textContent = isOpen ? "CLOSE [×]" : "MENU [+]";
    });
  }

  const revealEls = document.querySelectorAll(".reveal");
  if ("IntersectionObserver" in window) {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.08, rootMargin: "0px 0px -30px 0px" }
    );
    revealEls.forEach((el) => observer.observe(el));
  } else {
    revealEls.forEach((el) => el.classList.add("is-visible"));
  }
});
