
const SCRIPT_URL = "https://script.google.com/macros/s/AKfycbzJjDRBgRAy3wCf-3df_1zhaA2gtMz2apZJ4LfyAA5SJk8oUV-aw4VMVjGB4RBxM3yI/exec";

const WEBSITE_URL = "https://projekakhirkumpulan3-fyp.github.io/QR-BAGASI-SYSTEM-12/";

const form = document.getElementById("bagasiForm");
const mesej = document.getElementById("mesej");

function janaID() {
  if (window.crypto && crypto.randomUUID) {
    return crypto.randomUUID();
  }

  return "BAG-" + Date.now() + "-" +
    Math.random().toString(36).substring(2, 8);
}

form.addEventListener("submit", async function(event) {
  event.preventDefault();

  const bagasiID = janaID();
  const kodAkses = janaID().replace(/-/g, "").substring(0, 10).toUpperCase();

  const data = {
    action: "register",
    bagasiID: bagasiID,
    kodAkses: kodAkses,
    nama: document.getElementById("nama").value.trim(),
    telefon: document.getElementById("telefon").value.trim(),
    agensi: document.getElementById("agensi").value.trim(),
    jenis: document.getElementById("jenis").value,
    tarikh: document.getElementById("tarikh").value,
    asal: document.getElementById("asal").value.trim(),
    destinasi: document.getElementById("destinasi").value.trim(),
    pengangkutan: document.getElementById("pengangkutan").value.trim(),
    rujukan: document.getElementById("rujukan").value.trim(),
    bagasi: document.getElementById("bagasi").value.trim()
  };

  mesej.textContent = "Sedang menghantar pendaftaran...";

  try {
    await fetch(SCRIPT_URL, {
      method: "POST",
      mode: "no-cors",
      headers: {
        "Content-Type": "text/plain;charset=utf-8"
      },
      body: JSON.stringify(data)
    });

    const qrLink = WEBSITE_URL +
      "found.html?id=" + encodeURIComponent(bagasiID);

    document.getElementById("qrSection").style.display = "block";
    document.getElementById("qrcode").innerHTML = "";

    new QRCode(document.getElementById("qrcode"), {
      text: qrLink,
      width: 220,
      height: 220
    });

    document.getElementById("bagasiIDDisplay").textContent =
      "ID Bagasi: " + bagasiID;
    document.getElementById("kodAksesDisplay").textContent =
      kodAkses;

    document.getElementById("downloadQR").onclick = function() {
      const canvas = document.querySelector("#qrcode canvas");

      if (!canvas) {
        mesej.textContent = "QR belum tersedia.";
        return;
      }

      const link = document.createElement("a");
      link.download = "QR-BAGASI-" + bagasiID + ".png";
      link.href = canvas.toDataURL("image/png");
      link.click();
    };

    mesej.textContent =
      "Permintaan pendaftaran dihantar. Sila semak rekod Google Sheets sebelum menggunakan QR.";

    form.reset();

  } catch (error) {
    mesej.textContent = "Ralat: " + error.message;
  }
});
