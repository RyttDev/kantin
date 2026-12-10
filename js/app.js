const MATA_WANG = 'RM';

// 1. Senarai menu: setiap item ada nama dan harga
const senaraiMenu = [
  { nama: "Nasi Lemak Biasa", harga: 3.0 },
  { nama: "Mi Goreng", harga: 4.0 },
  { nama: "Roti Canai", harga: 1.5 },
  { nama: "Teh Ais", harga: 2.2 },
  { nama: "Milo Ais", harga: 2.5 },
];

// 2. Papar tarikh hari ini dalam Bahasa Melayu
const hariIni = new Date().toLocaleDateString("ms-MY", {
  weekday: "long",
  day: "numeric",
  month: "long",
  year: "numeric",
});
document.querySelector("#tarikh").textContent = hariIni;

// 3. Untuk setiap item menu, cipta satu kad dan masukkan ke dalam senarai
const senarai = document.querySelector("#senarai-menu");
for (const item of senaraiMenu) {
  const li = document.createElement("li");
  li.className = "kad-menu";

  const nama = document.createElement("span");
  nama.textContent = item.nama;

  const harga = document.createElement("span");
  harga.className = "harga";
  harga.textContent = MATA_WANG + item.harga.toFixed(2);

  li.append(nama, harga);
  senarai.append(li);
}

console.log("App Kantin KVKS sedia. Bilangan menu:", senaraiMenu.length);

if ("serviceWorker" in navigator) {
  navigator.serviceWorker.register("./sw.js").catch((error) => {
    console.error("Service worker gagal didaftarkan:", error);
  });
}
