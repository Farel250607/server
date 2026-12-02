/**
 * Certificate metadata catalog & detail page hydration for sertifikat.html
 */
(function () {
  "use strict";

  const CERTIFICATES = {
    mtcna: {
      title: "MikroTik Certified Network Associate",
      level: "Internasional",
      category: "Networking",
      date: "23 Februari 2025",
      issuer: "MIKROTIK",
      url: "https://www.mikrotik.com",
      image: "assets/img/sertifikat/mtcna.webp"
    },
    moe: {
      title: "Medallion of Excellence LKS Tingkat Nasional 2024",
      level: "Nasional",
      category: "IT Network System Administration",
      date: "24 Agustus 2024",
      issuer: "PUSPRESNAS",
      url: "https://smk.pusatprestasinasional.kemdikbud.go.id/lks/",
      image: "assets/img/sertifikat/moe.webp"
    },
    lkssumbar: {
      title: "Juara 1 LKS Tingkat Provinsi Sumatera Barat",
      level: "Provinsi",
      category: "IT Network System Administration",
      date: "29 Mei 2024",
      issuer: "PUSPRESNAS",
      url: "https://smk.pusatprestasinasional.kemdikbud.go.id/lks/",
      image: "assets/img/sertifikat/lkssumbar.webp"
    },
    lkskota: {
      title: "Juara 1 LKS Tingkat Kota Padang",
      level: "Kota",
      category: "IT Network System Administration",
      date: "8 Mei 2024",
      issuer: "PUSPRESNAS",
      url: "https://smk.pusatprestasinasional.kemdikbud.go.id/lks/",
      image: "assets/img/sertifikat/lkspadang.webp"
    },
    finalis: {
      title: "Finalis LKS Tingkat Nasional 2024",
      level: "Nasional",
      category: "IT Network System Administration",
      date: "24 Agustus 2024",
      issuer: "PUSPRESNAS",
      url: "https://smk.pusatprestasinasional.kemdikbud.go.id/lks/",
      image: "assets/img/sertifikat/finalis.webp"
    },
    juarasnc: {
      title: "Juara 1 Sumatera Networking Competition VIII",
      level: "Sumatera",
      category: "Sumatera Networking Competition VIII",
      date: "27 Juli 2025",
      issuer: "Politeknik Caltex Riau",
      url: "",
      image: "assets/img/sertifikat/juarasumatera.webp"
    },
    desainlogo: {
      title: "Juara 3 Desain Logo Tingkat Sumatera Barat",
      level: "Provinsi",
      category: "Desain Logo",
      date: "26 Oktober 2024",
      issuer: "Politeknik Pertanian Negeri Payakumbuh",
      url: "",
      image: "assets/img/sertifikat/desainlogo.webp"
    },
    cerdascermat: {
      title: "Juara 1 Cerdas Cermat Networking Tingkat Kota Padang",
      level: "Kota",
      category: "Cerdas Cermat Networking",
      date: "03 Mei 2025",
      issuer: "Politeknik Negeri Padang",
      url: "",
      image: "assets/img/sertifikat/cerdascermat.webp"
    },
    finalissnc: {
      title: "Peserta Sumatera Networking Competition VIII",
      level: "Sumatera",
      category: "Sumatera Networking Competition VIII",
      date: "27 Juli 2025",
      issuer: "Politeknik Caltex Riau",
      url: "",
      image: "assets/img/sertifikat/pesertasumatera.webp"
    },
    desainposter: {
      title: "Juara Harapan 1 Desain Poster Tingkat Sumatera Barat",
      level: "Provinsi",
      category: "Desain Poster",
      date: "2023",
      issuer: "Politeknik Negeri Padang",
      url: "",
      image: "assets/img/sertifikat/desainposter.webp"
    },
    magang: {
      title: "Magang Di PT Carano Integrasi Teknologi",
      level: "Kota",
      category: "Magang",
      date: "28 Februari 2025",
      issuer: "PT Carano Integrasi Teknologi",
      url: "https://cit.co.id/",
      image: "assets/img/sertifikat/magang.webp"
    },
    orbitaws: {
      title: "Melakukan Pelatihan Orbit AWS",
      level: "Nasional",
      category: "Pelatihan Orbit AWS",
      date: "31 Desember 2025",
      issuer: "Orbit Future Academy",
      url: "https://orbitfutureacademy.com/id/aws-re-start/",
      image: "assets/img/sertifikat/orbitaws.webp"
    },
    awsccp: {
      title: "AWS Certified Cloud Practitioner",
      level: "Internasional",
      category: "Cloud Computing",
      date: "16 Februari 2026",
      issuer: "Amazon Web Services (AWS)",
      url: "https://aws.amazon.com/verification",
      image: "assets/img/sertifikat/awsccp.webp"
    }
  };

  const headingEl = document.getElementById("cert-heading");
  if (!headingEl) return;

  const params = new URLSearchParams(window.location.search);
  const id = params.get("id") || "mtcna";
  const cert = CERTIFICATES[id] || CERTIFICATES.mtcna;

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
})();
