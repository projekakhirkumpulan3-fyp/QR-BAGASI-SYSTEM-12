
const SCRIPT_URL = "https://script.google.com/macros/s/AKfycbysKrib4tDEg60726HD58xpumw3hRBz0KX4Dh7VJg3Qs8FEmnSFn7rGSUtiKm9DGxbc/exec";

const WEBSITE_URL = "https://projekakhirkumpulan3-fyp.github.io/QR-BAGASI-SYSTEM-12/";

const form = document.getElementById("bagasiForm");
const mesej = document.getElementById("mesej");

form.addEventListener("submit", async function(event) {
  event.preventDefault();

  const bagasiID = crypto.randomUUID();

  const data = {
    action: "register",
    bagasiID: bagasiID,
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

  try {
    mesej.textContent = "Sedang mendaftar bagasi...";

    const response = await fetch(SCRIPT_URL, {
      method: "POST",
      headers: {
        "Content-Type": "text/plain;charset=utf-8"
      },
      body: JSON.stringify(data)
    });

    const result = await response.json();

    if (result.status !== "success") {
      throw new Error(result.message || "Pendaftaran gagal");
    }

    const qrLink = WEBSITE_URL + "found.html?id=" + encodeURIComponent(bagasiID);

    document.getElementById("qrSection").style.display = "block";

    document.getElementById("qrcode").innerHTML = "";

    new QRCode(document.getElementById("qrcode"), {
      text: qrLink,
      width: 220,
      height: 220
    });

    document.getElementById("bagasiIDDisplay").textContent =
      "ID Bagasi: " + bagasiID;

    document.getElementById("downloadQR").onclick = function() {
      const qrCanvas = document.querySelector("#qrcode canvas");

      if (!qrCanvas) {
        mesej.textContent = "QR belum tersedia.";
        return;
      }

      const link = document.createElement("a");
      link.download = "QR-BAGASI-" + bagasiID + ".png";
      link.href = qrCanvas.toDataURL("image/png");
      link.click();
    };

    mesej.textContent = "Pendaftaran berjaya! QR Bagasi telah dijana.";

    form.reset();

  } catch (error) {
    console.error(error);
    mesej.textContent =
      "Pendaftaran gagal: " + error.message;
  }
});
