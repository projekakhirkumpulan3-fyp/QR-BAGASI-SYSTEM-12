alert("FOUND.JS BERJAYA DIBUKA!");

const SCRIPT_URL = "https://script.google.com/macros/s/AKfycbysKrib4tDEg60726HD58xpumw3hRBz0KX4Dh7VJg3Qs8FEmnSFn7rGSUtiKm9DGxbc/exec";

const params = new URLSearchParams(window.location.search);
const bagasiID = params.get("id");

document.getElementById("hantarLokasi").addEventListener("click", function() {

  const mesej = document.getElementById("mesejLokasi");

  if (!bagasiID) {
    mesej.textContent = "ID bagasi tidak sah.";
    return;
  }

  if (!navigator.geolocation) {
    mesej.textContent = "Telefon tidak menyokong GPS.";
    return;
  }

  mesej.textContent = "Meminta kebenaran lokasi...";

  navigator.geolocation.getCurrentPosition(async function(position) {

    const data = {
      action: "location",
      bagasiID: bagasiID,
      latitude: position.coords.latitude,
      longitude: position.coords.longitude
    };

    try {
      await fetch(SCRIPT_URL, {
        method: "POST",
        mode: "no-cors",
        headers: {
          "Content-Type": "text/plain;charset=utf-8"
        },
        body: JSON.stringify(data)
      });

      mesej.textContent =
        "Permintaan lokasi telah dihantar. Terima kasih!";

    } catch (error) {
      mesej.textContent = "Gagal menghantar lokasi.";
    }

  }, function() {
    mesej.textContent =
      "Kebenaran lokasi tidak diberikan atau lokasi tidak dapat diperoleh.";
  });
});
