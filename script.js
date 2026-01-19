// Inisialisasi countdown
simplyCountdown(".simply-countdown", {
  year: 2026, // Target tahun (Wajib)
  month: 12, // Target bulan (Wajib)
  day: 25, // Target hari (Wajib)
  words: {
    // Kustomisasi kata (opsional)
    days: { singular: "hari", plural: "hari" },
    hours: { singular: "jam", plural: "jam" },
    minutes: { singular: "menit", plural: "menit" },
    seconds: { singular: "detik", plural: "detik" },
  },
  //   plural: true, // Gunakan bentuk jamak
  //   inline: false, // Set true untuk tampilan satu baris teks
  //   enableUtc: false, // Gunakan waktu lokal (false) atau UTC (true)
  //   onEnd: function () {
  //     console.log("Waktu sudah berakhir!");
  //   },
  //   refresh: 1000, // Update setiap 1 detik
  //   sectionClass: "simply-section", // Class CSS untuk setiap kotak
  //   amountClass: "simply-amount", // Class CSS untuk angka
  //   wordClass: "simply-word", // Class CSS untuk kata
});
