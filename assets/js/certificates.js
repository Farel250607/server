/**
 * Daftar Sertifikat & Penghargaan (Single Source of Truth)
 * Cukup tambah/ubah data di array CERTIFICATES_LIST di bawah ini,
 * maka kartu di index.html & halaman detail sertifikat.html otomatis ikut terupdate.
 */
(function () {
  "use strict";

  const CERTIFICATES_LIST = [
    {
      id: "awsccp",
      title: "AWS Certified Cloud Practitioner",
      level: "Internasional",
      category: "Cloud Computing",
      date: "16 Februari 2026",
      issuer: "Amazon Web Services (AWS)",
      url: "https://aws.amazon.com/verification",
      image: "assets/img/sertifikat/awsccp.webp"
    },
    {
      id: "mtcna",
      title: "MikroTik Certified Network Associate",
      level: "Internasional",
      category: "Networking",
      date: "23 Februari 2025",
      issuer: "MIKROTIK",
      url: "https://www.mikrotik.com",
      image: "assets/img/sertifikat/mtcna.webp"
    },
    {
      id: "moe",
      title: "Medallion of Excellence LKS Tingkat Nasional 2024",
      level: "Nasional",
      category: "IT Network System Administration",
      date: "24 Agustus 2024",
      issuer: "PUSPRESNAS",
      url: "https://smk.pusatprestasinasional.kemdikbud.go.id/lks/",
      image: "assets/img/sertifikat/moe.webp"
    },
    {
      id: "lkssumbar",
      title: "Juara 1 LKS Tingkat Provinsi Sumatera Barat",
      level: "Provinsi",
      category: "IT Network System Administration",
      date: "29 Mei 2024",
      issuer: "PUSPRESNAS",
      url: "https://smk.pusatprestasinasional.kemdikbud.go.id/lks/",
      image: "assets/img/sertifikat/lkssumbar.webp"
    },
    {
      id: "lkskota",
      title: "Juara 1 LKS Tingkat Kota Padang",
      level: "Kota",
      category: "IT Network System Administration",
      date: "8 Mei 2024",
      issuer: "PUSPRESNAS",
      url: "https://smk.pusatprestasinasional.kemdikbud.go.id/lks/",
      image: "assets/img/sertifikat/lkspadang.webp"
    },
    {
      id: "finalis",
      title: "Finalis LKS Tingkat Nasional 2024",
      level: "Nasional",
      category: "IT Network System Administration",
      date: "24 Agustus 2024",
      issuer: "PUSPRESNAS",
      url: "https://smk.pusatprestasinasional.kemdikbud.go.id/lks/",
      image: "assets/img/sertifikat/finalis.webp"
    },
    {
      id: "juarasnc",
      title: "Juara 1 Sumatera Networking Competition VIII",
      level: "Sumatera",
      category: "Sumatera Networking Competition VIII",
      date: "27 Juli 2025",
      issuer: "Politeknik Caltex Riau",
      url: "",
      image: "assets/img/sertifikat/juarasumatera.webp"
    },
    {
      id: "desainlogo",
      title: "Juara 3 Desain Logo Tingkat Sumatera Barat",
      level: "Provinsi",
      category: "Desain Logo",
      date: "26 Oktober 2024",
      issuer: "Politeknik Pertanian Negeri Payakumbuh",
      url: "",
      image: "assets/img/sertifikat/desainlogo.webp"
    },
    {
      id: "cerdascermat",
      title: "Juara 1 Cerdas Cermat Networking Tingkat Kota Padang",
      level: "Kota",
      category: "Cerdas Cermat Networking",
      date: "03 Mei 2025",
      issuer: "Politeknik Negeri Padang",
      url: "",
      image: "assets/img/sertifikat/cerdascermat.webp"
    },
    {
      id: "orbitaws",
      title: "Melakukan Pelatihan Orbit AWS",
      level: "Nasional",
      category: "Pelatihan Orbit AWS",
      date: "31 Desember 2025",
      issuer: "Orbit Future Academy",
      url: "https://orbitfutureacademy.com/id/aws-re-start/",
      image: "assets/img/sertifikat/orbitaws.webp"
    },
    {
      id: "finalissnc",
      title: "Peserta Sumatera Networking Competition VIII",
      level: "Sumatera",
      category: "Sumatera Networking Competition VIII",
      date: "27 Juli 2025",
      issuer: "Politeknik Caltex Riau",
      url: "",
      image: "assets/img/sertifikat/pesertasumatera.webp"
    },
    {
      id: "desainposter",
      title: "Juara Harapan 1 Desain Poster Tingkat Sumatera Barat",
      level: "Provinsi",
      category: "Desain Poster",
      date: "2023",
      issuer: "Politeknik Negeri Padang",
      url: "",
      image: "assets/img/sertifikat/desainposter.webp"
    },
    {
      id: "magang",
      title: "Magang Di PT Carano Integrasi Teknologi",
      level: "Kota",
      category: "Magang",
      date: "28 Februari 2025",
      issuer: "PT Carano Integrasi Teknologi",
      url: "https://cit.co.id/",
      image: "assets/img/sertifikat/magang.webp"
    }
  ];

  function createIconLink(href, className, iconClass, title, gallery, ariaLabel, text) {
    const link = document.createElement("a");
    link.href = href;
    if (className) link.className = className;
    if (title) link.title = title;
    if (gallery) link.setAttribute("data-gallery", gallery);
    if (ariaLabel) link.setAttribute("aria-label", ariaLabel);

    const icon = document.createElement("i");
    icon.className = iconClass;
    icon.setAttribute("aria-hidden", "true");
    link.appendChild(icon);

    if (text) {
      link.appendChild(document.createTextNode(" " + text));
    }
    return link;
  }

  // 1. Render grid sertifikat di halaman utama (index.html)
  const gridEl = document.getElementById("portfolio-grid");
  if (gridEl) {
    const fragment = document.createDocumentFragment();

    CERTIFICATES_LIST.forEach((cert) => {
      const levelSlug = (cert.level || "").toLowerCase().trim();
      const detailUrl = `sertifikat.html?id=${encodeURIComponent(cert.id)}`;

      const item = document.createElement("div");
      item.className = `col-lg-4 col-md-6 portfolio-item ${levelSlug}`;
      item.setAttribute("data-reveal", "");

      const card = document.createElement("article");
      card.className = "portfolio-card";

      const thumb = document.createElement("div");
      thumb.className = "portfolio-thumb";

      const img = document.createElement("img");
      img.src = cert.image;
      img.alt = cert.title;
      img.loading = "lazy";
      img.decoding = "async";

      const overlay = document.createElement("div");
      overlay.className = "portfolio-overlay";
      overlay.appendChild(
        createIconLink(
          cert.image,
          "glightbox",
          "bi bi-zoom-in",
          cert.title,
          "sertifikat",
          `Perbesar sertifikat ${cert.title}`
        )
      );
      overlay.appendChild(
        createIconLink(
          detailUrl,
          "",
          "bi bi-link-45deg",
          "",
          "",
          `Lihat detail sertifikat ${cert.title}`
        )
      );

      thumb.appendChild(img);
      thumb.appendChild(overlay);

      const caption = document.createElement("div");
      caption.className = "portfolio-caption";

      const badge = document.createElement("span");
      badge.className = "portfolio-badge";
      badge.textContent = cert.level;

      const heading = document.createElement("h3");
      heading.textContent = cert.title;

      const mobileActions = document.createElement("div");
      mobileActions.className = "portfolio-actions-mobile";
      mobileActions.appendChild(
        createIconLink(
          cert.image,
          "glightbox",
          "bi bi-zoom-in",
          cert.title,
          "sertifikat-mobile",
          "",
          "Lihat"
        )
      );
      mobileActions.appendChild(
        createIconLink(detailUrl, "", "bi bi-info-circle", "", "", "", "Detail")
      );

      caption.appendChild(badge);
      caption.appendChild(heading);
      caption.appendChild(mobileActions);

      card.appendChild(thumb);
      card.appendChild(caption);
      item.appendChild(card);
      fragment.appendChild(item);
    });

    gridEl.appendChild(fragment);
  }

  // 2. Isi data halaman detail (sertifikat.html)
  const headingEl = document.getElementById("cert-heading");
  if (headingEl) {
    const params = new URLSearchParams(window.location.search);
    const id = params.get("id") || CERTIFICATES_LIST[0].id;
    const cert =
      CERTIFICATES_LIST.find((item) => item.id === id) || CERTIFICATES_LIST[0];

    document.title = cert.title + " | M Farel Fresh Dani";
    headingEl.textContent = cert.title;
    document.getElementById("cert-breadcrumb").textContent = cert.level;
    document.getElementById("cert-title").textContent = cert.title;
    document.getElementById("cert-level").textContent = cert.level;
    document.getElementById("cert-category").textContent = cert.category;
    document.getElementById("cert-date").textContent = cert.date;

    const img = document.getElementById("cert-img");
    img.src = cert.image;
    img.alt = cert.title;

    const zoom = document.getElementById("cert-zoom");
    zoom.href = cert.image;
    zoom.title = cert.title;

    const issuerEl = document.getElementById("cert-issuer");
    issuerEl.textContent = "";
    if (cert.url) {
      const link = document.createElement("a");
      link.href = cert.url;
      link.target = "_blank";
      link.rel = "noopener noreferrer";
      link.textContent = cert.issuer;
      issuerEl.appendChild(link);
    } else {
      issuerEl.textContent = cert.issuer;
    }
  }
})();
