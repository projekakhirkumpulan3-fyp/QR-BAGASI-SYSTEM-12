
const SCRIPT_URL = "https://script.google.com/macros/s/AKfycbzJjDRBgRAy3wCf-3df_1zhaA2gtMz2apZJ4LfyAA5SJk8oUV-aw4VMVjGB4RBxM3yI/exec";

const params = new URLSearchParams(window.location.search);
const bagasiID = params.get("id");

const mesej = document.getElementById("mesejLokasi");

// DAPATKAN MAKLUMAT PEMILIK
function dapatkanPemilik() {
  if (!bagasiID) {
    mesej.textContent = "ID bagasi tidak sah.";
    return;
  }

  const callbackName = "paparPemilik_" + Date.now();

  window[callbackName] = function(data) {
    delete window[callbackName];

    if (data.status !== "success") {
      mesej.textContent = "Maklumat pemilik tidak dijumpai.";
      return;
    }

    document.getElementById("namaPemilik").textContent = data.nama;
    document.getElementById("telefonPemilik").textContent = data.telefon;

    let nombor = String(data.telefon).replace(/\D/g, "");

if (nombor.startsWith("00")) {
  nombor = nombor.substring(2);
}

// Format 0123456789
if (nombor.startsWith("0")) {
  nombor = "60" + nombor.substring(1);
}

// Format 123456789 apabila angka 0 dibuang Google Sheets
else if (
  nombor.startsWith("1") &&
  (nombor.length === 9 || nombor.length === 10)
) {
  nombor = "60" + nombor;
}

const butangWhatsApp =
  document.getElementById("whatsappPemilik");

if (
  /^60(?:1[0-9]{8,9})$/.test(nombor)
) {
  butangWhatsApp.href = "https://wa.me/" + nombor;
  butangWhatsApp.style.display = "block";
} else {
  butangWhatsApp.style.display = "none";
}
  };

  const script = document.createElement("script");

  script.src = SCRIPT_URL +
    "?id=" + encodeURIComponent(bagasiID) +
    "&callback=" + callbackName;

  script.onerror = function() {
    mesej.textContent = "Gagal mendapatkan maklumat pemilik.";
    delete window[callbackName];
  };

  document.body.appendChild(script);
}

// HANTAR LOKASI
document.getElementById("hantarLokasi").addEventListener("click", function() {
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

// JALANKAN
dapatkanPemilik();
