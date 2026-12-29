
const SCRIPT_URL = "https://script.google.com/macros/s/AKfycbysKrib4tDEg60726HD58xpumw3hRBz0KX4Dh7VJg3Qs8FEmnSFn7rGSUtiKm9DGxbc/exec";

const form = document.getElementById("bagasiForm");

form.addEventListener("submit", async function(event) {
  event.preventDefault();

  const mesej = document.getElementById("mesej");

  // Jana ID unik untuk setiap bagasi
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
    mesej.textContent = "Menghantar pendaftaran...";

    await fetch(SCRIPT_URL, {
      method: "POST",
      mode: "no-cors",
      headers: {
        "Content-Type": "text/plain;charset=utf-8"
      },
      body: JSON.stringify(data)
    });

    mesej.textContent =
      "Permintaan pendaftaran telah dihantar. Sila semak Google Sheets sebelum meneruskan.";

  } catch (error) {
    mesej.textContent =
      "Penghantaran gagal. Sila cuba sekali lagi.";
    console.error(error);
  }
});
