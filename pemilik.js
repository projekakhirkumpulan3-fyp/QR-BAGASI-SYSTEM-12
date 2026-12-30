const SCRIPT_URL = "https://script.google.com/macros/s/AKfycbzJjDRBgRAy3wCf-3df_1zhaA2gtMz2apZJ4LfyAA5SJk8oUV-aw4VMVjGB4RBxM3yI/exec";

const butang = document.getElementById("semakLokasi");
const mesej = document.getElementById("mesejPemilik");

butang.addEventListener("click", function() {
  const bagasiID = document.getElementById("bagasiID").value.trim();
  const kodAkses = document.getElementById("kodAkses").value.trim();

  if (!bagasiID || !kodAkses) {
    mesej.textContent = "Sila isi ID bagasi dan kod akses.";
    return;
  }

  mesej.textContent = "Sedang menyemak maklumat...";

  const callbackName = "paparLokasi_" + Date.now();

  window[callbackName] = function(data) {
    delete window[callbackName];

    if (data.status !== "success") {
      mesej.textContent = "ID bagasi atau kod akses tidak sah, atau lokasi belum diterima.";
      return;
    }

    document.getElementById("masaLokasi").textContent =
      "Tarikh dan masa: " + data.masa;

    document.getElementById("petaLokasi").href =
      "https://www.google.com/maps?q=" +
      data.latitude + "," + data.longitude;

    document.getElementById("hasilLokasi").style.display = "block";
    mesej.textContent = "Lokasi bagasi berjaya ditemui.";
  };

  const script = document.createElement("script");

  script.src = SCRIPT_URL +
    "?action=getLocation" +
    "&id=" + encodeURIComponent(bagasiID) +
    "&kodAkses=" + encodeURIComponent(kodAkses) +
    "&callback=" + callbackName;

  script.onerror = function() {
    mesej.textContent = "Gagal menghubungi server.";
    delete window[callbackName];
  };

  document.body.appendChild(script);
});