/* LakuHarian v2 — Offline-First UMKM & Warung Helper PWA
   Features: Quick-Sell Menu + Change Calc, Top Sellers ("What Actually Sells"),
   Stock Tracking (Tersedia/Habis), Offline QRIS Display, Printable A4 Price Tags, Daily Readiness */

(function () {
  'use strict';

  const STORAGE_KEY = 'lakuharian_state_v2';

  const I18N = {
    id: {
      skipToMain: 'Lompat ke ruang kerja',
      warungNameLabel: 'Nama warung',
      warungPlaceholder: 'Nama Warung Anda',
      navLedger: 'Buku Kas',
      navMenu: 'Menu & Stok',
      navKasbon: 'Kasbon',
      navChecklist: 'Siap Buka',
      updateBannerText: 'Versi baru LakuHarian tersedia.',
      reloadBtn: 'Muat Ulang',
      mobileQuickSellBtn: '+ Jual Cepat',
      rekapPeriodDay: 'Ringkasan Hari Ini',
      rekapPeriodWeek: 'Ringkasan 7 Hari',
      rekapPeriodMonth: 'Ringkasan Bulan Ini',
      rangeMonth: 'Bulan ini',
      shoppingTitle: 'Daftar Belanja Besok (Otomatis dari Stok Habis/Tipis)',
      shoppingShareWa: 'Kirim ke WA',
      shoppingEmpty: 'Semua stok aman. Item habis atau sisa ≤ 3 otomatis muncul di sini.',
      shoppingPlaceholder: 'Tambah belanja pasar (mis. Beras 5kg, Gas LPG)',
      addShortBtn: 'Tambah',
      loadTemplateBtn: 'Template Warung',
      kasbonTitle: 'Kasbon / Catatan Utang',
      kasbonUnpaidTotal: 'Total Belum Lunas',
      kasbonPaidTotal: 'Sudah Dilunasi',
      kasbonFilterUnpaid: 'Belum Lunas',
      kasbonFilterPaid: 'Lunas',
      kasbonEmpty: 'Tidak ada catatan kasbon di filter ini.',
      kasbonNameLabel: 'Nama Pelanggan',
      kasbonNamePlaceholder: 'Pak Wayan (Ojek)',
      kasbonPhoneLabel: 'No. WhatsApp (opsional)',
      kasbonNotePlaceholder: 'Nasi campur + kopi, bayar Jumat',
      addKasbonBtn: 'Catat Kasbon',
      markPaidBtn: 'Lunas',
      remindWaBtn: 'WA',
      errKasbonName: 'Masukkan nama pelanggan.',
      kasbonMeta: (n) => `${n} belum lunas`,
      toastKasbonAdded: 'Kasbon dicatat.',
      toastKasbonPaid: 'Kasbon lunas & masuk ke Buku Kas hari ini.',
      toastKasbonDeleted: 'Catatan kasbon dihapus.',
      templateModalTitle: 'Pilih Awal Warung Anda',
      templateModalDesc:
        'Hapus data contoh dan mulai dengan daftar menu siap pakai — semua harga & nama bisa diubah kapan saja.',
      tplNasiTitle: 'Warung Nasi & Lalapan',
      tplNasiDesc: 'Nasi campur, ayam goreng, soto, es teh, kopi',
      tplKopiTitle: 'Warung Kopi & Minuman',
      tplKopiDesc: 'Kopi Bali, es teh, es jeruk, mie goreng, gorengan',
      tplKelontongTitle: 'Toko Kelontong / Sembako',
      tplKelontongDesc: 'Beras, minyak, telur, air galon, gas LPG, mie instan',
      tplBlankTitle: 'Kosong Total',
      tplBlankDesc: 'Mulai dari 0 tanpa menu awal',
      toastTemplateLoaded: 'Template warung diterapkan. Siap dipakai!',
      calcBtn: 'Kalkulator',
      calcTitle: 'Kalkulator Warung',
      calcUseIn: 'Masukkan ke Jualan',
      calcUseOut: 'Masukkan ke Belanja',
      calcApplied: 'Nominal dimasukkan ke Buku Kas.',
      fullscreenBtn: 'Layar Penuh',
      exitFullscreenBtn: 'Tutup Layar Penuh',
      checklistSectorTitle: 'Daftar Cek Harian',
      installApp: 'Pasang di HP',
      offlineMode: 'Offline',
      sampleBannerText: 'Mode contoh aktif — coba bebas atau mulai warung Anda.',
      clearSampleBtn: 'Mulai Warung Anda',
      ledgerTitle: 'Buku Kas Harian',
      todayBtn: 'Hari ini',
      netProfit: 'Bersih Hari Ini',
      totalIn: 'Masuk (Jual)',
      totalOut: 'Keluar (Belanja)',
      topSellersTitle: 'Paling Laku',
      rangeToday: 'Hari ini',
      range7d: '7 Hari',
      topSellersEmpty:
        'Belum ada data menu terjual. Catat jualan dari tombol menu cepat untuk melihat menu paling laku.',
      filterAll: 'Semua',
      typeInShort: 'Masuk',
      typeOutShort: 'Keluar',
      emptyLedger:
        'Belum ada catatan untuk tanggal ini. Pilih menu di sebelah atau catat manual.',
      emptyFilter: 'Tidak ada catatan untuk filter ini pada tanggal tersebut.',
      shareWhatsApp: 'Kirim Ringkasan WA',
      copySummary: 'Salin Teks',
      exportCsv: 'Unduh CSV',
      backupJson: 'Cadangkan HP',
      restoreJson: 'Pulihkan',
      modeQuickSell: 'Jual Cepat',
      modeManual: 'Manual / Belanja',
      quickMenuEmpty:
        'Belum ada menu. Tambahkan menu di tab Menu & Stok agar bisa dicatat 1 ketuk di sini.',
      cartTitle: 'Pesanan Aktif',
      clearCart: 'Kosongkan',
      cartTotal: 'Total Bayar',
      cashReceivedLabel: 'Uang Diterima (opsional)',
      exactCash: 'Pas',
      changeLabel: (val) => `Kembalian: ${val}`,
      shortLabel: (val) => `Kurang: ${val}`,
      saveSaleBtn: 'Simpan Jualan',
      saveEntryBtn: 'Simpan Catatan',
      updateEntryBtn: 'Simpan Perubahan',
      showQrisBtn: 'Tunjukkan QRIS',
      editingEntry: 'Mengubah catatan',
      cancelBtn: 'Batal',
      entryTypeLabel: 'Jenis Transaksi',
      typeIn: 'Masuk (Jual)',
      typeOut: 'Keluar (Belanja)',
      amountLabel: 'Jumlah (Rp)',
      noteLabel: 'Catatan / Barang',
      notePlaceholder: 'Belanja pasar pagi / es batu',
      errAmount: 'Masukkan jumlah rupiah lebih dari 0.',
      errEmptyCart: 'Pilih minimal 1 menu terlebih dahulu.',
      editBtn: 'Ubah',
      deleteBtn: 'Hapus',
      undoBtn: 'Urungkan',
      menuStockTitle: 'Menu, Stok & Label Harga',
      stockBoardTitle: 'Stok Hari Ini (ketuk status untuk ubah)',
      restockAllBtn: 'Semua Tersedia',
      inStockOpt: 'Tersedia',
      soldOutOpt: 'Habis',
      stockLeft: (n) => `Sisa ${n}`,
      stockUnlimited: 'Stok aman',
      a4PreviewTitle: 'Pratinjau Cetak Label Harga A4',
      hideSoldoutPrint: 'Sembunyikan menu habis saat cetak',
      editingTag: 'Mengubah menu',
      tagNameLabel: 'Nama Menu / Barang',
      tagNamePlaceholder: 'Nasi Campur Bali',
      tagPriceLabel: 'Harga (Rp)',
      tagUnitLabel: 'Satuan',
      stockQtyLabel: 'Jumlah Stok (opsional)',
      stockQtyPlaceholder: 'Kosong = tak terbatas',
      stockStatusLabel: 'Status',
      tagNoteLabel: 'Keterangan singkat (opsional)',
      tagNotePlaceholder: 'Ayam suwir + sambal matah',
      addTagBtn: 'Tambah Menu',
      updateTagBtn: 'Simpan Menu',
      tagLayoutLabel: 'Ukuran Label per Lembar A4',
      layoutLarge: '4 / A4 Besar',
      layoutStandard: '8 / A4 Standar',
      layoutCompact: '12 / A4 Ringkas',
      tagThemeLabel: 'Gaya Cetak',
      themeInk: 'Hemat Tinta (B/W)',
      themeWarm: 'Kertas Warung',
      printTagsBtn: 'Cetak Label A4',
      errTagName: 'Masukkan nama menu atau barang.',
      errTagPrice: 'Masukkan harga rupiah lebih dari 0.',
      emptyTags: 'Belum ada menu. Tambahkan menu pertama di panel sebelah.',
      emptyPrintSheet: 'Semua menu sedang habis atau belum ada menu untuk dicetak.',
      checklistTitle: 'Siap Buka & QRIS Warung',
      readinessProgress: 'Kesiapan Hari Ini',
      qrisSetupTitle: 'QRIS Warung (Tersimpan di HP)',
      qrisSetupDesc:
        'Unggah foto QRIS Anda sekali saja. Tersimpan langsung di HP untuk ditunjukkan ke pembeli tanpa internet.',
      qrisReady: 'Tersimpan offline',
      qrisNotSet: 'Belum diunggah',
      uploadQrisBtn: 'Unggah Foto QRIS',
      replaceQrisBtn: 'Ganti Foto QRIS',
      removeQrisBtn: 'Hapus QRIS',
      qrisPayAmount: 'Total Pembayaran',
      qrisNotUploaded:
        'Belum ada foto QRIS tersimpan di HP ini. Unggah foto/screenshot QRIS warung Anda sekali saja — tersimpan offline untuk pembeli scan.',
      doneBtn: 'Selesai',
      addCheckLabel: 'Tambah cek harian sendiri',
      addCheckPlaceholder: 'Siapkan sambal matah & kerupuk',
      pillarSelectLabel: 'Kategori',
      pillarCleanShort: 'Kebersihan & Tempat Duduk',
      pillarPriceShort: 'Harga & Tampilan',
      pillarCashShort: 'Kas, Kembalian & QRIS',
      pillarCleanFull: 'Kebersihan & Tempat Duduk',
      pillarPriceFull: 'Harga Jelas & Tampilan',
      pillarCashFull: 'Kas, Kembalian & QRIS',
      addCheckBtn: 'Tambah ke Daftar',
      storageTitle: 'Penyimpanan Offline di HP',
      storageBody:
        'Semua catatan, stok, dan foto QRIS disimpan langsung di memori HP Anda — tidak perlu akun atau internet. Tambahkan ke Layar Utama (Add to Home Screen) agar bisa dibuka seperti aplikasi biasa.',
      storageUsage: (kb) => `Tersimpan lokal di perangkat ini: ${kb} KB · Siap offline`,
      footerCredit: 'Dibuat oleh Sammy Alimam · 2026',
      resetChecklistBtn: 'Reset Cek Hari Ini',
      shareChecklistWa: 'Bagikan Status WA',
      toastSaved: 'Jualan tersimpan.',
      toastUpdated: 'Catatan diperbarui.',
      toastDeleted: 'Catatan dihapus.',
      toastRestored: 'Catatan dikembalikan.',
      toastCopied: 'Ringkasan disalin ke clipboard.',
      toastCsvDone: 'File CSV diunduh.',
      toastBackupDone: 'Cadangan JSON diunduh.',
      toastRestoreDone: 'Data berhasil dipulihkan.',
      toastRestoreErr: 'File cadangan tidak valid.',
      toastSampleCleared: 'Data contoh dihapus. Siap mencatat warung Anda.',
      toastTagAdded: 'Menu ditambahkan.',
      toastTagUpdated: 'Menu diperbarui.',
      toastTagDeleted: 'Menu dihapus.',
      toastRestockedAll: 'Semua menu ditandai tersedia.',
      toastQrisSaved: 'Foto QRIS tersimpan offline di HP.',
      toastQrisRemoved: 'Foto QRIS dihapus.',
      toastQrisErr: 'Gagal membaca gambar. Coba file foto lain.',
      toastCheckReset: 'Daftar cek hari ini direset.',
      defaultSaleNote: 'Penjualan harian',
      defaultExpenseNote: 'Belanja bahan / operasional',
      reconcileAll: (count) => `${count} catatan hari ini`,
      reconcileFiltered: (shown, total, sum) =>
        `Menampilkan ${shown} dari ${total} catatan · Subtotal: ${sum}`,
      stockMeta: (avail, sold) => `${avail} tersedia · ${sold} habis`,
      checklistMeta: (done, total) => `${done} / ${total} siap`,
      sellerQty: (n) => `${n} terjual`
    },
    en: {
      skipToMain: 'Skip to workspace',
      warungNameLabel: 'Shop / Warung name',
      warungPlaceholder: 'Your Warung Name',
      navLedger: 'Ledger',
      navMenu: 'Menu & Stock',
      navKasbon: 'Tabs',
      navChecklist: 'Readiness',
      updateBannerText: 'A new version of LakuHarian is ready.',
      reloadBtn: 'Reload',
      mobileQuickSellBtn: '+ Quick Sell',
      rekapPeriodDay: "Today's Summary",
      rekapPeriodWeek: 'Last 7 Days',
      rekapPeriodMonth: 'This Month',
      rangeMonth: 'Month',
      shoppingTitle: "Tomorrow's Market List (Auto from Sold-Out / Low Stock)",
      shoppingShareWa: 'Send to WA',
      shoppingEmpty: 'All stock looks good. Sold-out or low items (≤ 3) appear here automatically.',
      shoppingPlaceholder: 'Add market item (e.g. Rice 5kg, LPG gas)',
      addShortBtn: 'Add',
      loadTemplateBtn: 'Shop Templates',
      kasbonTitle: 'Customer Tabs (Kasbon)',
      kasbonUnpaidTotal: 'Total Unpaid',
      kasbonPaidTotal: 'Collected (Paid)',
      kasbonFilterUnpaid: 'Unpaid',
      kasbonFilterPaid: 'Paid',
      kasbonEmpty: 'No customer tabs in this filter.',
      kasbonNameLabel: 'Customer Name',
      kasbonNamePlaceholder: 'Pak Wayan (Ojek)',
      kasbonPhoneLabel: 'WhatsApp Number (optional)',
      kasbonNotePlaceholder: 'Nasi campur + coffee, pays Friday',
      addKasbonBtn: 'Add Tab',
      markPaidBtn: 'Mark Paid',
      remindWaBtn: 'WA',
      errKasbonName: 'Enter a customer name.',
      kasbonMeta: (n) => `${n} unpaid`,
      toastKasbonAdded: 'Customer tab recorded.',
      toastKasbonPaid: 'Tab marked paid & added to today’s Ledger.',
      toastKasbonDeleted: 'Tab removed.',
      templateModalTitle: 'Choose Your Shop Starter',
      templateModalDesc:
        'Clear sample data and start with ready-made menu items — edit any price or name anytime.',
      tplNasiTitle: 'Warung Nasi / Rice Stall',
      tplNasiDesc: 'Nasi campur, fried chicken, soto, iced tea, coffee',
      tplKopiTitle: 'Coffee & Drinks Stall',
      tplKopiDesc: 'Bali coffee, iced tea, orange juice, fried noodles, snacks',
      tplKelontongTitle: 'Grocery / Sembako Kiosk',
      tplKelontongDesc: 'Rice, cooking oil, eggs, water gallon, LPG gas, instant noodles',
      tplBlankTitle: 'Completely Blank',
      tplBlankDesc: 'Start from scratch with 0 items',
      toastTemplateLoaded: 'Starter template applied!',
      calcBtn: 'Calculator',
      calcTitle: 'Warung Calculator',
      calcUseIn: 'Use as Sale',
      calcUseOut: 'Use as Expense',
      calcApplied: 'Amount sent to Ledger.',
      fullscreenBtn: 'Full Screen',
      exitFullscreenBtn: 'Exit Full Screen',
      checklistSectorTitle: 'Daily Checklist',
      installApp: 'Install App',
      offlineMode: 'Offline',
      sampleBannerText: 'Sample mode active — explore or start your own shop.',
      clearSampleBtn: 'Start Your Shop',
      ledgerTitle: 'Daily Ledger & Quick Sell',
      todayBtn: 'Today',
      netProfit: 'Net Today',
      totalIn: 'Sales (In)',
      totalOut: 'Expenses (Out)',
      topSellersTitle: 'Top Sellers (What Actually Sells)',
      rangeToday: 'Today',
      range7d: '7 Days',
      topSellersEmpty:
        'No item sales tracked yet. Tap menu items in Quick Sell to see what sells best.',
      filterAll: 'All',
      typeInShort: 'Sales',
      typeOutShort: 'Expenses',
      emptyLedger: 'No entries for this date yet. Tap a menu item or record manually.',
      emptyFilter: 'No entries match this filter on the selected date.',
      shareWhatsApp: 'Share WA Summary',
      copySummary: 'Copy Text',
      exportCsv: 'Export CSV',
      backupJson: 'Phone Backup',
      restoreJson: 'Restore',
      modeQuickSell: 'Quick Sell',
      modeManual: 'Manual / Expense',
      quickMenuEmpty:
        'No menu items yet. Add items in Menu & Stock to ring up sales in 1 tap here.',
      cartTitle: 'Current Order',
      clearCart: 'Clear',
      cartTotal: 'Total Due',
      cashReceivedLabel: 'Cash Received (optional)',
      exactCash: 'Exact',
      changeLabel: (val) => `Change: ${val}`,
      shortLabel: (val) => `Short by: ${val}`,
      saveSaleBtn: 'Record Sale',
      saveEntryBtn: 'Save Entry',
      updateEntryBtn: 'Save Changes',
      showQrisBtn: 'Show QRIS',
      editingEntry: 'Editing entry',
      cancelBtn: 'Cancel',
      entryTypeLabel: 'Entry Type',
      typeIn: 'Sale (In)',
      typeOut: 'Expense (Out)',
      amountLabel: 'Amount (Rp)',
      noteLabel: 'Item / Note',
      notePlaceholder: 'Morning market run / ice',
      errAmount: 'Enter an amount greater than 0.',
      errEmptyCart: 'Tap at least 1 menu item first.',
      editBtn: 'Edit',
      deleteBtn: 'Delete',
      undoBtn: 'Undo',
      menuStockTitle: 'Menu, Stock & Price Tags',
      stockBoardTitle: "Today's Stock (tap status to toggle)",
      restockAllBtn: 'Mark All Available',
      inStockOpt: 'In Stock',
      soldOutOpt: 'Sold Out',
      stockLeft: (n) => `${n} left`,
      stockUnlimited: 'In stock',
      a4PreviewTitle: 'Printable A4 Price Tags Preview',
      hideSoldoutPrint: 'Hide sold-out items when printing',
      editingTag: 'Editing menu item',
      tagNameLabel: 'Item / Menu Name',
      tagNamePlaceholder: 'Balinese Nasi Campur',
      tagPriceLabel: 'Price (Rp)',
      tagUnitLabel: 'Unit',
      stockQtyLabel: 'Stock Qty (optional)',
      stockQtyPlaceholder: 'Blank = unlimited',
      stockStatusLabel: 'Status',
      tagNoteLabel: 'Short note (optional)',
      tagNotePlaceholder: 'Shredded chicken + sambal matah',
      addTagBtn: 'Add Item',
      updateTagBtn: 'Save Item',
      tagLayoutLabel: 'Tag Size per A4 Sheet',
      layoutLarge: '4 / A4 Large',
      layoutStandard: '8 / A4 Standard',
      layoutCompact: '12 / A4 Compact',
      tagThemeLabel: 'Print Style',
      themeInk: 'Ink-Saver (B/W)',
      themeWarm: 'Market Paper',
      printTagsBtn: 'Print A4 Tags',
      errTagName: 'Enter an item or menu name.',
      errTagPrice: 'Enter a price greater than 0.',
      emptyTags: 'No menu items yet. Add your first item in the panel.',
      emptyPrintSheet: 'All items are sold out or no menu items to print.',
      checklistTitle: 'Opening Readiness & QRIS',
      readinessProgress: "Today's Readiness",
      qrisSetupTitle: 'Warung QRIS (Stored on Phone)',
      qrisSetupDesc:
        'Upload your QRIS photo once. Stored offline on your phone so customers can scan anytime without internet.',
      qrisReady: 'Saved offline',
      qrisNotSet: 'Not uploaded',
      uploadQrisBtn: 'Upload QRIS Photo',
      replaceQrisBtn: 'Replace QRIS Photo',
      removeQrisBtn: 'Remove QRIS',
      qrisPayAmount: 'Amount to Pay',
      qrisNotUploaded:
        'No QRIS photo saved on this phone yet. Upload a photo or screenshot of your warung QRIS once — saved offline for customers to scan.',
      doneBtn: 'Done',
      addCheckLabel: 'Add your own daily check',
      addCheckPlaceholder: 'Prep sambal matah & crackers',
      pillarSelectLabel: 'Category',
      pillarCleanShort: 'Cleanliness & Seating',
      pillarPriceShort: 'Clear Prices & Display',
      pillarCashShort: 'Cash Float & QRIS',
      pillarCleanFull: 'Cleanliness & Seating',
      pillarPriceFull: 'Clear Prices & Display',
      pillarCashFull: 'Cash Float & QRIS',
      addCheckBtn: 'Add to List',
      storageTitle: 'Offline Phone Storage',
      storageBody:
        'All sales, stock status, and your QRIS photo are saved directly on your phone — no account or internet required. Use Add to Home Screen to open it like a native app.',
      storageUsage: (kb) => `Stored locally on this device: ${kb} KB · Offline ready`,
      footerCredit: 'Made by Sammy Alimam · 2026',
      resetChecklistBtn: "Reset Today's Check",
      shareChecklistWa: 'Share Status to WA',
      toastSaved: 'Sale recorded.',
      toastUpdated: 'Entry updated.',
      toastDeleted: 'Entry deleted.',
      toastRestored: 'Entry restored.',
      toastCopied: 'Summary copied to clipboard.',
      toastCsvDone: 'CSV downloaded.',
      toastBackupDone: 'JSON backup downloaded.',
      toastRestoreDone: 'Backup restored.',
      toastRestoreErr: 'Invalid backup file.',
      toastSampleCleared: 'Sample data cleared. Ready for your warung.',
      toastTagAdded: 'Menu item added.',
      toastTagUpdated: 'Menu item updated.',
      toastTagDeleted: 'Menu item deleted.',
      toastRestockedAll: 'All items marked in stock.',
      toastQrisSaved: 'QRIS photo saved offline on device.',
      toastQrisRemoved: 'QRIS photo removed.',
      toastQrisErr: 'Could not read image. Try another photo.',
      toastCheckReset: "Today's checklist reset.",
      defaultSaleNote: 'Daily sale',
      defaultExpenseNote: 'Supplies / expense',
      reconcileAll: (count) => `${count} entries today`,
      reconcileFiltered: (shown, total, sum) =>
        `Showing ${shown} of ${total} entries · Subtotal: ${sum}`,
      stockMeta: (avail, sold) => `${avail} in stock · ${sold} sold out`,
      checklistMeta: (done, total) => `${done} / ${total} ready`,
      sellerQty: (n) => `${n} sold`
    }
  };

  function getTodayISO() {
    const now = new Date();
    const y = now.getFullYear();
    const m = String(now.getMonth() + 1).padStart(2, '0');
    const d = String(now.getDate()).padStart(2, '0');
    return `${y}-${m}-${d}`;
  }

  function shiftISO(isoDate, deltaDays) {
    const [y, m, d] = isoDate.split('-').map(Number);
    const dt = new Date(y, m - 1, d + deltaDays);
    return `${dt.getFullYear()}-${String(dt.getMonth() + 1).padStart(2, '0')}-${String(
      dt.getDate()
    ).padStart(2, '0')}`;
  }

  function getNowTime() {
    const now = new Date();
    return `${String(now.getHours()).padStart(2, '0')}:${String(now.getMinutes()).padStart(2, '0')}`;
  }

  function makeId(prefix) {
    return `${prefix}_${Date.now().toString(36)}_${Math.random().toString(36).slice(2, 6)}`;
  }

  function formatRp(amount, withSign = false) {
    const abs = Math.abs(Math.round(amount || 0));
    const formatted = abs.toString().replace(/\B(?=(\d{3})+(?!\d))/g, '.');
    if (withSign) {
      if (amount > 0) return `+Rp ${formatted}`;
      if (amount < 0) return `-Rp ${formatted}`;
    } else if (amount < 0) {
      return `-Rp ${formatted}`;
    }
    return `Rp ${formatted}`;
  }

  function parseRpInput(raw) {
    const digits = String(raw || '').replace(/[^\d]/g, '');
    return digits ? parseInt(digits, 10) : 0;
  }

  function formatInputDigits(num) {
    if (!num) return '';
    return String(num).replace(/\B(?=(\d{3})+(?!\d))/g, '.');
  }

  function defaultChecklistItems() {
    return [
      {
        id: 'chk_1',
        pillar: 'clean',
        textId: 'Meja, kursi & lantai bersih sebelum buka',
        textEn: 'Tables, seating & floor wiped clean before opening',
        custom: false
      },
      {
        id: 'chk_2',
        pillar: 'clean',
        textId: 'Tempat sampah tertutup & tisu/air cuci tangan tersedia',
        textEn: 'Covered trash bin & handwashing / tissues ready',
        custom: false
      },
      {
        id: 'chk_3',
        pillar: 'clean',
        textId: 'Etalase makanan tertutup rapat dari debu & lalat',
        textEn: 'Food display covered against dust & flies',
        custom: false
      },
      {
        id: 'chk_4',
        pillar: 'price',
        textId: 'Label harga menu utama terlihat jelas dari depan',
        textEn: 'Main menu price tags clearly visible from the front',
        custom: false
      },
      {
        id: 'chk_5',
        pillar: 'price',
        textId: 'Menu habis hari ini sudah ditandai di aplikasi & etalase',
        textEn: 'Sold-out items marked in the app & on display',
        custom: false
      },
      {
        id: 'chk_6',
        pillar: 'price',
        textId: 'Papan nama / jam buka warung rapi & terbaca',
        textEn: 'Warung sign & opening hours neat and readable',
        custom: false
      },
      {
        id: 'chk_7',
        pillar: 'cash',
        textId: 'Uang kembalian pecahan kecil (Rp 2rb–10rb) siap',
        textEn: 'Small change bills (Rp 2k–10k) stocked in drawer',
        custom: false
      },
      {
        id: 'chk_8',
        pillar: 'cash',
        textId: 'Standee & foto QRIS di HP siap di-scan pembeli',
        textEn: 'QRIS standee & phone QRIS image ready to scan',
        custom: false
      },
      {
        id: 'chk_9',
        pillar: 'cash',
        textId: 'Catat modal belanja pagi sebelum transaksi pertama',
        textEn: 'Morning stock expenses logged before first sale',
        custom: false
      }
    ];
  }

  function createInitialState() {
    const today = getTodayISO();
    const yesterday = shiftISO(today, -1);
    return {
      lang: 'id',
      view: 'ledger',
      warungName: 'Warung Ibu Sari (Contoh)',
      isSample: true,
      selectedDate: today,
      filter: 'all',
      summaryRange: 'day',
      kasbonFilter: 'unpaid',
      entryMode: 'quick',
      tagLayout: 8,
      tagTheme: 'ink',
      hideSoldoutPrint: true,
      qrisImageData: null,
      kasbon: [
        {
          id: 'kb_s1',
          name: 'Pak Wayan (Ojek)',
          phone: '',
          amount: 20000,
          note: 'Nasi Campur + Kopi Bali',
          date: today,
          paid: false,
          paidDate: null
        },
        {
          id: 'kb_s2',
          name: 'Ibu Komang',
          phone: '',
          amount: 18000,
          note: 'Nasi Ayam Betutu',
          date: yesterday,
          paid: true,
          paidDate: today
        }
      ],
      shoppingCustom: [
        { id: 'sh_1', text: 'Beras 5 kg & minyak goreng', done: false },
        { id: 'sh_2', text: 'Gas LPG 3 kg', done: false }
      ],
      shoppingAutoChecked: [],
      tags: [
        {
          id: 'tag_1',
          name: 'Nasi Campur Bali',
          price: 15000,
          unit: '/porsi',
          note: 'Ayam suwir + lawar + sambal matah',
          inStock: true,
          stockQty: 14
        },
        {
          id: 'tag_2',
          name: 'Nasi Ayam Betutu',
          price: 18000,
          unit: '/porsi',
          note: 'Kuah betutu + kacang + sayur',
          inStock: true,
          stockQty: 8
        },
        {
          id: 'tag_3',
          name: 'Soto Ayam',
          price: 14000,
          unit: '/mangkok',
          note: 'Bisa tambah nasi +3rb',
          inStock: true,
          stockQty: 6
        },
        {
          id: 'tag_4',
          name: 'Tipat Cantok',
          price: 12000,
          unit: '/porsi',
          note: 'Bumbu kacang segar',
          inStock: false,
          stockQty: 0
        },
        {
          id: 'tag_5',
          name: 'Es Teh Manis',
          price: 4000,
          unit: '/gelas',
          note: 'Panas / dingin',
          inStock: true,
          stockQty: null
        },
        {
          id: 'tag_6',
          name: 'Kopi Bali Tubruk',
          price: 5000,
          unit: '/gelas',
          note: 'Gula terpisah tersedia',
          inStock: true,
          stockQty: null
        },
        {
          id: 'tag_7',
          name: 'Gorengan Campur',
          price: 2000,
          unit: '/pcs',
          note: 'Tempe, tahu, bakwan',
          inStock: true,
          stockQty: 18
        },
        {
          id: 'tag_8',
          name: 'Air Mineral 600ml',
          price: 4000,
          unit: '/botol',
          note: 'Dingin / biasa',
          inStock: true,
          stockQty: 22
        }
      ],
      transactions: [
        {
          id: 'tx_s1',
          date: today,
          time: '07:15',
          type: 'out',
          amount: 145000,
          note: 'Belanja pasar pagi (beras, ayam, sayur)',
          items: []
        },
        {
          id: 'tx_s2',
          date: today,
          time: '08:30',
          type: 'in',
          amount: 57000,
          note: '3x Nasi Campur Bali, 3x Es Teh Manis',
          items: [
            { id: 'tag_1', name: 'Nasi Campur Bali', qty: 3, price: 15000 },
            { id: 'tag_5', name: 'Es Teh Manis', qty: 3, price: 4000 }
          ]
        },
        {
          id: 'tx_s3',
          date: today,
          time: '09:10',
          type: 'in',
          amount: 38000,
          note: '2x Soto Ayam, 2x Kopi Bali Tubruk',
          items: [
            { id: 'tag_3', name: 'Soto Ayam', qty: 2, price: 14000 },
            { id: 'tag_6', name: 'Kopi Bali Tubruk', qty: 2, price: 5000 }
          ]
        },
        {
          id: 'tx_s4',
          date: today,
          time: '11:45',
          type: 'in',
          amount: 80000,
          note: '4x Nasi Ayam Betutu, 2x Air Mineral 600ml',
          items: [
            { id: 'tag_2', name: 'Nasi Ayam Betutu', qty: 4, price: 18000 },
            { id: 'tag_8', name: 'Air Mineral 600ml', qty: 2, price: 4000 }
          ]
        },
        {
          id: 'tx_s5',
          date: today,
          time: '12:20',
          type: 'in',
          amount: 68000,
          note: '4x Nasi Campur Bali, 2x Es Teh Manis',
          items: [
            { id: 'tag_1', name: 'Nasi Campur Bali', qty: 4, price: 15000 },
            { id: 'tag_5', name: 'Es Teh Manis', qty: 2, price: 4000 }
          ]
        },
        {
          id: 'tx_s6',
          date: today,
          time: '13:05',
          type: 'out',
          amount: 25000,
          note: 'Es batu & galon air',
          items: []
        },
        {
          id: 'tx_s7',
          date: today,
          time: '14:15',
          type: 'in',
          amount: 28000,
          note: '10x Gorengan Campur, 2x Es Teh Manis',
          items: [
            { id: 'tag_7', name: 'Gorengan Campur', qty: 10, price: 2000 },
            { id: 'tag_5', name: 'Es Teh Manis', qty: 2, price: 4000 }
          ]
        },
        {
          id: 'tx_y1',
          date: yesterday,
          time: '12:00',
          type: 'in',
          amount: 120000,
          note: '8x Nasi Campur Bali',
          items: [{ id: 'tag_1', name: 'Nasi Campur Bali', qty: 8, price: 15000 }]
        }
      ],
      checklistItems: defaultChecklistItems(),
      checklistDoneByDate: {
        [today]: ['chk_1', 'chk_3', 'chk_4', 'chk_7', 'chk_8']
      }
    };
  }

  function loadState() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) return createInitialState();
      const parsed = JSON.parse(raw);
      const base = createInitialState();
      return {
        ...base,
        ...parsed,
        transactions: Array.isArray(parsed.transactions) ? parsed.transactions : base.transactions,
        tags: Array.isArray(parsed.tags)
          ? parsed.tags.map((tg) => ({
              ...tg,
              inStock: tg.inStock !== false,
              stockQty:
                tg.stockQty === null || tg.stockQty === undefined || tg.stockQty === ''
                  ? null
                  : Number(tg.stockQty)
            }))
          : base.tags,
        checklistItems:
          Array.isArray(parsed.checklistItems) && parsed.checklistItems.length
            ? parsed.checklistItems
            : base.checklistItems,
        checklistDoneByDate:
          parsed.checklistDoneByDate && typeof parsed.checklistDoneByDate === 'object'
            ? parsed.checklistDoneByDate
            : {},
        kasbon: Array.isArray(parsed.kasbon) ? parsed.kasbon : base.kasbon,
        shoppingCustom: Array.isArray(parsed.shoppingCustom)
          ? parsed.shoppingCustom
          : base.shoppingCustom,
        shoppingAutoChecked: Array.isArray(parsed.shoppingAutoChecked)
          ? parsed.shoppingAutoChecked
          : [],
        summaryRange: parsed.summaryRange || 'day',
        kasbonFilter: parsed.kasbonFilter || 'unpaid'
      };
    } catch {
      return createInitialState();
    }
  }

  let state = loadState();
  let cart = new Map(); // tagId -> qty
  let editingTxId = null;
  let editingTagId = null;
  let lastDeletedTx = null;
  let toastTimer = null;
  let deferredInstallPrompt = null;

  function saveState() {
    try {
      const serialized = JSON.stringify(state);
      localStorage.setItem(STORAGE_KEY, serialized);
      updateStorageMeta(serialized.length);
    } catch {
      // Storage quota fallback
    }
  }

  function updateStorageMeta(bytes) {
    if (!el.storageUsageMeta) return;
    const kb = Math.max(1, Math.round((bytes || JSON.stringify(state).length) / 1024));
    el.storageUsageMeta.textContent = t('storageUsage')(kb);
  }

  function t(key) {
    const dict = I18N[state.lang] || I18N.id;
    return dict[key] ?? I18N.id[key] ?? key;
  }

  // ==================== DOM REFS ====================
  const el = {
    warungInput: document.getElementById('warung-name-input'),
    openCalcBtn: document.getElementById('open-calc-btn'),
    openQrisBtn: document.getElementById('open-qris-btn'),
    installPwaBtn: document.getElementById('install-pwa-btn'),
    offlineIndicator: document.getElementById('offline-indicator'),
    updateBanner: document.getElementById('update-banner'),
    reloadPwaBtn: document.getElementById('reload-pwa-btn'),
    sampleBanner: document.getElementById('sample-banner'),
    clearSampleBtn: document.getElementById('clear-sample-btn'),
    navTabs: document.querySelectorAll('.nav-tab'),
    langBtns: document.querySelectorAll('.lang-btn'),
    panels: {
      ledger: document.getElementById('panel-ledger'),
      tags: document.getElementById('panel-tags'),
      kasbon: document.getElementById('panel-kasbon'),
      checklist: document.getElementById('panel-checklist')
    },
    // Ledger
    dateInput: document.getElementById('ledger-date'),
    datePrev: document.getElementById('date-prev'),
    dateNext: document.getElementById('date-next'),
    dateToday: document.getElementById('date-today'),
    summaryPeriodLabel: document.getElementById('summary-period-label'),
    summaryRangeBtns: document.querySelectorAll('[data-summary-range]'),
    topSellersScope: document.getElementById('top-sellers-scope'),
    statNet: document.getElementById('stat-net'),
    statIn: document.getElementById('stat-in'),
    statOut: document.getElementById('stat-out'),
    topSellersList: document.getElementById('top-sellers-list'),
    topSellersEmpty: document.getElementById('top-sellers-empty'),
    filterBtns: document.querySelectorAll('.filter-btn'),
    reconcileNote: document.getElementById('reconcile-note'),
    txList: document.getElementById('tx-list'),
    txEmpty: document.getElementById('tx-empty'),
    txEmptyText: document.getElementById('tx-empty-text'),
    // Quick sell & Manual
    modeBtns: document.querySelectorAll('[data-entry-mode]'),
    quickSellPane: document.getElementById('quick-sell-pane'),
    quickMenuGrid: document.getElementById('quick-menu-grid'),
    quickMenuEmpty: document.getElementById('quick-menu-empty'),
    cartBox: document.getElementById('cart-box'),
    cartItems: document.getElementById('cart-items'),
    cartTotal: document.getElementById('cart-total'),
    cartClearBtn: document.getElementById('cart-clear-btn'),
    cashReceived: document.getElementById('cash-received'),
    changeResult: document.getElementById('change-result'),
    txForm: document.getElementById('tx-form'),
    txAmount: document.getElementById('tx-amount'),
    txNote: document.getElementById('tx-note'),
    txError: document.getElementById('tx-error'),
    editDraftBanner: document.getElementById('edit-draft-banner'),
    cancelEditBtn: document.getElementById('cancel-edit-btn'),
    itemSuggestions: document.getElementById('item-suggestions'),
    ledgerPrimaryBtn: document.getElementById('ledger-primary-btn'),
    ledgerQrisBtn: document.getElementById('ledger-qris-btn'),
    fsLedgerPrimaryBtn: document.getElementById('fs-ledger-primary-btn'),
    fsLedgerQrisBtn: document.getElementById('fs-ledger-qris-btn'),
    focusToggleBtns: document.querySelectorAll('[data-focus-sector]'),
    waShareBtn: document.getElementById('wa-share-btn'),
    copySummaryBtn: document.getElementById('copy-summary-btn'),
    exportCsvBtn: document.getElementById('export-csv-btn'),
    backupJsonBtn: document.getElementById('backup-json-btn'),
    restoreJsonInput: document.getElementById('restore-json-input'),
    // Menu & Stock & Price Tags
    tagsScopeMeta: document.getElementById('tags-scope-meta'),
    stockList: document.getElementById('stock-list'),
    stockEmpty: document.getElementById('stock-empty'),
    restockAllBtn: document.getElementById('restock-all-btn'),
    hideSoldoutPrint: document.getElementById('hide-soldout-print'),
    printSheet: document.getElementById('print-sheet'),
    tagForm: document.getElementById('tag-form'),
    tagEditBanner: document.getElementById('tag-edit-banner'),
    tagCancelEdit: document.getElementById('tag-cancel-edit'),
    tagName: document.getElementById('tag-name'),
    tagPrice: document.getElementById('tag-price'),
    tagUnit: document.getElementById('tag-unit'),
    tagStockQty: document.getElementById('tag-stock-qty'),
    tagStatus: document.getElementById('tag-status'),
    tagNote: document.getElementById('tag-note'),
    tagError: document.getElementById('tag-error'),
    tagSubmitBtn: document.getElementById('tag-submit-btn'),
    tagDeleteBtn: document.getElementById('tag-delete-btn'),
    tagLayoutBtns: document.querySelectorAll('[data-tag-layout]'),
    tagThemeBtns: document.querySelectorAll('[data-tag-theme]'),
    printTagsBtn: document.getElementById('print-tags-btn'),
    openTemplatesBtn: document.getElementById('open-templates-btn'),
    // Shopping List
    shoppingList: document.getElementById('shopping-list'),
    shoppingEmpty: document.getElementById('shopping-empty'),
    shoppingAddForm: document.getElementById('shopping-add-form'),
    shoppingNewInput: document.getElementById('shopping-new-input'),
    shoppingWaBtn: document.getElementById('shopping-wa-btn'),
    // Kasbon
    kasbonScopeMeta: document.getElementById('kasbon-scope-meta'),
    statKasbonUnpaid: document.getElementById('stat-kasbon-unpaid'),
    statKasbonPaid: document.getElementById('stat-kasbon-paid'),
    kasbonFilterBtns: document.querySelectorAll('[data-kasbon-filter]'),
    kasbonList: document.getElementById('kasbon-list'),
    kasbonEmpty: document.getElementById('kasbon-empty'),
    kasbonForm: document.getElementById('kasbon-form'),
    kasbonName: document.getElementById('kasbon-name'),
    kasbonAmount: document.getElementById('kasbon-amount'),
    kasbonPhone: document.getElementById('kasbon-phone'),
    kasbonNote: document.getElementById('kasbon-note'),
    kasbonError: document.getElementById('kasbon-error'),
    // Mobile Dock & Template Modal
    mobileQuickSellBtn: document.getElementById('mobile-quicksell-btn'),
    mobileKasbonBtn: document.getElementById('mobile-kasbon-btn'),
    templateModal: document.getElementById('template-modal'),
    closeTemplateBtn: document.getElementById('close-template-btn'),
    templateCards: document.querySelectorAll('[data-template]'),
    // Checklist & QRIS Setup
    checklistScoreText: document.getElementById('checklist-score-text'),
    checklistGroups: document.getElementById('checklist-groups'),
    readinessPct: document.getElementById('readiness-pct'),
    readinessProgressbar: document.getElementById('readiness-progressbar'),
    readinessFill: document.getElementById('readiness-fill'),
    pillarBreakdown: document.getElementById('pillar-breakdown'),
    qrisStatusText: document.getElementById('qris-status-text'),
    qrisFileInput: document.getElementById('qris-file-input'),
    removeQrisBtn: document.getElementById('remove-qris-btn'),
    checkAddForm: document.getElementById('check-add-form'),
    checkNewText: document.getElementById('check-new-text'),
    checkNewPillar: document.getElementById('check-new-pillar'),
    storageUsageMeta: document.getElementById('storage-usage-meta'),
    checklistResetBtn: document.getElementById('checklist-reset-btn'),
    checklistWaBtn: document.getElementById('checklist-wa-btn'),
    // QRIS Modal
    qrisModal: document.getElementById('qris-modal'),
    qrisModalShop: document.getElementById('qris-modal-shop'),
    qrisAmountBanner: document.getElementById('qris-amount-banner'),
    qrisModalAmount: document.getElementById('qris-modal-amount'),
    qrisPreviewImg: document.getElementById('qris-preview-img'),
    qrisEmptyState: document.getElementById('qris-empty-state'),
    qrisModalFileInput: document.getElementById('qris-modal-file-input'),
    qrisReplaceWrap: document.getElementById('qris-replace-wrap'),
    qrisReplaceFileInput: document.getElementById('qris-replace-file-input'),
    closeQrisBtn: document.getElementById('close-qris-btn'),
    qrisDoneBtn: document.getElementById('qris-done-btn'),
    // Calculator Modal
    calcModal: document.getElementById('calc-modal'),
    closeCalcBtn: document.getElementById('close-calc-btn'),
    calcExpr: document.getElementById('calc-expr'),
    calcValue: document.getElementById('calc-value'),
    calcKeys: document.querySelectorAll('.calc-key'),
    calcUseIn: document.getElementById('calc-use-in'),
    calcUseOut: document.getElementById('calc-use-out'),
    // Toast
    toast: document.getElementById('toast'),
    toastMessage: document.getElementById('toast-message'),
    toastUndoBtn: document.getElementById('toast-undo-btn')
  };

  // ==================== TOAST ====================
  function showToast(message, undoHandler = null) {
    clearTimeout(toastTimer);
    el.toastMessage.textContent = message;
    if (undoHandler) {
      el.toastUndoBtn.hidden = false;
      el.toastUndoBtn.onclick = () => {
        undoHandler();
        el.toast.hidden = true;
      };
    } else {
      el.toastUndoBtn.hidden = true;
      el.toastUndoBtn.onclick = null;
    }
    el.toast.hidden = false;
    toastTimer = setTimeout(() => {
      el.toast.hidden = true;
    }, undoHandler ? 5500 : 3000);
  }

  // ==================== I18N & HEADER ====================
  function applyI18n() {
    document.documentElement.lang = state.lang;
    document.querySelectorAll('[data-i18n]').forEach((node) => {
      const key = node.getAttribute('data-i18n');
      const val = t(key);
      if (typeof val === 'string') node.textContent = val;
    });
    el.warungInput.placeholder = t('warungPlaceholder');
    el.txNote.placeholder = t('notePlaceholder');
    el.tagName.placeholder = t('tagNamePlaceholder');
    el.tagNote.placeholder = t('tagNotePlaceholder');
    el.tagStockQty.placeholder = t('stockQtyPlaceholder');
    el.checkNewText.placeholder = t('addCheckPlaceholder');
    el.shoppingNewInput.placeholder = t('shoppingPlaceholder');
    el.kasbonName.placeholder = t('kasbonNamePlaceholder');
    el.kasbonNote.placeholder = t('kasbonNotePlaceholder');
    el.tagSubmitBtn.textContent = editingTagId ? t('updateTagBtn') : t('addTagBtn');

    el.langBtns.forEach((btn) => {
      btn.setAttribute('aria-pressed', String(btn.dataset.lang === state.lang));
    });
    updateLedgerPrimaryLabel();
    updateStorageMeta();
  }

  function updateLedgerPrimaryLabel() {
    let label;
    if (state.entryMode === 'quick') {
      const total = getCartTotal();
      label = total > 0 ? `${t('saveSaleBtn')} · ${formatRp(total)}` : t('saveSaleBtn');
    } else {
      label = editingTxId ? t('updateEntryBtn') : t('saveEntryBtn');
    }
    el.ledgerPrimaryBtn.textContent = label;
    if (el.fsLedgerPrimaryBtn) el.fsLedgerPrimaryBtn.textContent = label;
  }

  function renderHeader() {
    el.warungInput.value = state.warungName;
    el.sampleBanner.hidden = !state.isSample;
    el.navTabs.forEach((tab) => {
      const active = tab.dataset.view === state.view;
      tab.setAttribute('aria-selected', String(active));
    });
    Object.entries(el.panels).forEach(([key, panel]) => {
      panel.hidden = key !== state.view;
    });
  }

  function updateOnlineStatus() {
    el.offlineIndicator.hidden = navigator.onLine;
  }

  // ==================== CART & QUICK SELL ====================
  function getCartTotal() {
    let sum = 0;
    for (const [id, qty] of cart.entries()) {
      const item = state.tags.find((tg) => tg.id === id);
      if (item && qty > 0) sum += item.price * qty;
    }
    return sum;
  }

  function renderEntryMode() {
    el.modeBtns.forEach((btn) => {
      btn.classList.toggle('is-active', btn.dataset.entryMode === state.entryMode);
    });
    el.quickSellPane.hidden = state.entryMode !== 'quick';
    el.txForm.hidden = state.entryMode !== 'manual';
    updateLedgerPrimaryLabel();
  }

  function renderQuickMenu() {
    el.quickMenuGrid.innerHTML = '';
    if (state.tags.length === 0) {
      el.quickMenuEmpty.hidden = false;
      el.cartBox.hidden = true;
      return;
    }
    el.quickMenuEmpty.hidden = true;
    const frag = document.createDocumentFragment();

    for (const item of state.tags) {
      const inCartQty = cart.get(item.id) || 0;
      const isOut = !item.inStock || (item.stockQty !== null && item.stockQty <= 0);
      const remaining =
        item.stockQty !== null ? Math.max(0, item.stockQty - inCartQty) : null;

      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = `quick-item-btn${inCartQty > 0 ? ' in-cart' : ''}`;
      btn.disabled = isOut || (remaining !== null && remaining <= 0 && inCartQty === 0);

      btn.addEventListener('click', () => {
        if (item.stockQty !== null && inCartQty >= item.stockQty) return;
        cart.set(item.id, inCartQty + 1);
        renderQuickMenu();
        renderCart();
      });

      const nameEl = document.createElement('span');
      nameEl.className = 'quick-item-name';
      nameEl.textContent = item.name;

      const foot = document.createElement('div');
      foot.className = 'quick-item-foot';

      const priceEl = document.createElement('span');
      priceEl.className = 'quick-item-price tabular';
      priceEl.textContent = formatRp(item.price);

      const stockEl = document.createElement('span');
      stockEl.className = 'quick-item-stock tabular';
      if (isOut) {
        stockEl.textContent = t('soldOutOpt');
        stockEl.classList.add('is-low');
      } else if (remaining !== null) {
        stockEl.textContent = t('stockLeft')(remaining);
        if (remaining <= 3) stockEl.classList.add('is-low');
      }

      foot.append(priceEl, stockEl);
      btn.append(nameEl, foot);

      if (inCartQty > 0) {
        const badge = document.createElement('span');
        badge.className = 'quick-item-qty tabular';
        badge.textContent = String(inCartQty);
        btn.appendChild(badge);
      }

      frag.appendChild(btn);
    }

    el.quickMenuGrid.appendChild(frag);
  }

  function renderCart() {
    // Prune deleted items
    for (const id of Array.from(cart.keys())) {
      if (!state.tags.some((tg) => tg.id === id) || cart.get(id) <= 0) {
        cart.delete(id);
      }
    }

    if (cart.size === 0) {
      el.cartBox.hidden = true;
      el.cashReceived.value = '';
      el.changeResult.hidden = true;
      updateLedgerPrimaryLabel();
      return;
    }

    el.cartBox.hidden = false;
    el.cartItems.innerHTML = '';
    const frag = document.createDocumentFragment();

    for (const [id, qty] of cart.entries()) {
      const item = state.tags.find((tg) => tg.id === id);
      if (!item) continue;

      const li = document.createElement('li');
      li.className = 'cart-item-row';

      const nameSpan = document.createElement('span');
      nameSpan.textContent = `${item.name} (${formatRp(item.price * qty)})`;

      const ctrl = document.createElement('div');
      ctrl.className = 'cart-qty-ctrl';

      const minus = document.createElement('button');
      minus.type = 'button';
      minus.className = 'qty-step-btn';
      minus.textContent = '−';
      minus.setAttribute('aria-label', `Kurangi ${item.name}`);
      minus.addEventListener('click', () => {
        if (qty <= 1) cart.delete(id);
        else cart.set(id, qty - 1);
        renderQuickMenu();
        renderCart();
      });

      const count = document.createElement('span');
      count.className = 'tabular';
      count.textContent = String(qty);

      const plus = document.createElement('button');
      plus.type = 'button';
      plus.className = 'qty-step-btn';
      plus.textContent = '+';
      plus.setAttribute('aria-label', `Tambah ${item.name}`);
      plus.addEventListener('click', () => {
        if (item.stockQty !== null && qty >= item.stockQty) return;
        cart.set(id, qty + 1);
        renderQuickMenu();
        renderCart();
      });

      ctrl.append(minus, count, plus);
      li.append(nameSpan, ctrl);
      frag.appendChild(li);
    }

    el.cartItems.appendChild(frag);
    const total = getCartTotal();
    el.cartTotal.textContent = formatRp(total);
    updateChangeDisplay();
    updateLedgerPrimaryLabel();
  }

  function updateChangeDisplay() {
    const total = getCartTotal();
    const paid = parseRpInput(el.cashReceived.value);
    if (!paid || total <= 0) {
      el.changeResult.hidden = true;
      return;
    }
    const diff = paid - total;
    el.changeResult.hidden = false;
    if (diff >= 0) {
      el.changeResult.classList.remove('is-short');
      el.changeResult.textContent = t('changeLabel')(formatRp(diff));
    } else {
      el.changeResult.classList.add('is-short');
      el.changeResult.textContent = t('shortLabel')(formatRp(Math.abs(diff)));
    }
  }

  function commitCartSale() {
    if (cart.size === 0) {
      showToast(t('errEmptyCart'));
      return;
    }
    const lineItems = [];
    let total = 0;
    const noteParts = [];

    for (const [id, qty] of cart.entries()) {
      const item = state.tags.find((tg) => tg.id === id);
      if (!item || qty <= 0) continue;
      lineItems.push({ id: item.id, name: item.name, qty, price: item.price });
      total += item.price * qty;
      noteParts.push(`${qty}x ${item.name}`);

      // Auto-decrement tracked stock
      if (item.stockQty !== null) {
        item.stockQty = Math.max(0, item.stockQty - qty);
        if (item.stockQty === 0) item.inStock = false;
      }
    }

    if (total <= 0) return;

    state.transactions.push({
      id: makeId('tx'),
      date: state.selectedDate,
      time: getNowTime(),
      type: 'in',
      amount: total,
      note: noteParts.join(', '),
      items: lineItems
    });

    cart.clear();
    el.cashReceived.value = '';
    saveState();
    renderLedger();
    renderQuickMenu();
    renderCart();
    renderTags();
    showToast(t('toastSaved'));
  }

  // ==================== LEDGER & TOP SELLERS ====================
  function getDayTransactions(dateISO) {
    return state.transactions
      .filter((tx) => tx.date === dateISO)
      .sort((a, b) => (b.time || '').localeCompare(a.time || ''));
  }

  function computeDayStats(dayTxs) {
    let totalIn = 0;
    let totalOut = 0;
    for (const tx of dayTxs) {
      if (tx.type === 'in') totalIn += tx.amount;
      else totalOut += tx.amount;
    }
    return { totalIn, totalOut, net: totalIn - totalOut };
  }

  function getRangeWindow() {
    const endDate = state.selectedDate;
    if (state.summaryRange === 'week') {
      return { startDate: shiftISO(endDate, -6), endDate, label: t('rekapPeriodWeek') };
    }
    if (state.summaryRange === 'month') {
      const [y, m] = endDate.split('-');
      return { startDate: `${y}-${m}-01`, endDate: `${y}-${m}-31`, label: t('rekapPeriodMonth') };
    }
    return { startDate: endDate, endDate, label: t('rekapPeriodDay') };
  }

  function renderTopSellers(rangeTxs, rangeLabel) {
    el.topSellersScope.textContent = rangeLabel;
    const map = new Map();
    for (const tx of rangeTxs) {
      if (tx.type !== 'in') continue;
      if (!Array.isArray(tx.items) || tx.items.length === 0) continue;
      for (const line of tx.items) {
        const key = line.name;
        const prev = map.get(key) || { name: line.name, qty: 0, rev: 0 };
        prev.qty += Number(line.qty) || 0;
        prev.rev += (Number(line.qty) || 0) * (Number(line.price) || 0);
        map.set(key, prev);
      }
    }

    const ranked = Array.from(map.values())
      .sort((a, b) => b.rev - a.rev || b.qty - a.qty)
      .slice(0, 5);

    el.topSellersList.innerHTML = '';
    if (ranked.length === 0) {
      el.topSellersEmpty.hidden = false;
      return;
    }

    el.topSellersEmpty.hidden = true;
    const maxRev = ranked[0].rev || 1;
    const frag = document.createDocumentFragment();

    for (const row of ranked) {
      const li = document.createElement('li');
      li.className = 'seller-row';

      const meta = document.createElement('div');
      meta.className = 'seller-meta';

      const name = document.createElement('span');
      name.className = 'seller-name';
      name.textContent = row.name;

      const stats = document.createElement('span');
      stats.className = 'seller-stats tabular';
      stats.innerHTML = `${t('sellerQty')(row.qty)} · <strong>${formatRp(row.rev)}</strong>`;

      meta.append(name, stats);

      const track = document.createElement('div');
      track.className = 'seller-bar-track';
      const fill = document.createElement('div');
      fill.className = 'seller-bar-fill';
      fill.style.width = `${Math.max(8, Math.round((row.rev / maxRev) * 100))}%`;
      track.appendChild(fill);

      li.append(meta, track);
      frag.appendChild(li);
    }

    el.topSellersList.appendChild(frag);
  }

  function renderItemSuggestions() {
    el.itemSuggestions.innerHTML = '';
    const seen = new Set();
    state.tags.forEach((tag) => {
      if (tag.name && !seen.has(tag.name)) {
        seen.add(tag.name);
        const opt = document.createElement('option');
        opt.value = tag.name;
        el.itemSuggestions.appendChild(opt);
      }
    });
  }

  function renderLedger() {
    el.dateInput.value = state.selectedDate;
    const dayTxs = getDayTransactions(state.selectedDate);
    const { startDate, endDate, label } = getRangeWindow();
    const rangeTxs = state.transactions.filter(
      (tx) => tx.date >= startDate && tx.date <= endDate
    );
    const stats = computeDayStats(rangeTxs);

    el.summaryPeriodLabel.textContent = label;
    el.summaryRangeBtns.forEach((btn) => {
      btn.classList.toggle('is-active', btn.dataset.summaryRange === state.summaryRange);
    });

    el.statNet.textContent = formatRp(stats.net, stats.net < 0);
    el.statNet.classList.toggle('is-negative', stats.net < 0);
    el.statIn.textContent = formatRp(stats.totalIn);
    el.statOut.textContent = formatRp(stats.totalOut);

    renderTopSellers(rangeTxs, label);

    el.filterBtns.forEach((btn) => {
      btn.classList.toggle('is-active', btn.dataset.filter === state.filter);
    });

    const filtered = dayTxs.filter((tx) => {
      if (state.filter === 'all') return true;
      return tx.type === state.filter;
    });

    if (state.filter === 'all') {
      el.reconcileNote.textContent = t('reconcileAll')(dayTxs.length);
    } else {
      const filteredSum = filtered.reduce(
        (acc, tx) => acc + (tx.type === 'in' ? tx.amount : -tx.amount),
        0
      );
      el.reconcileNote.textContent = t('reconcileFiltered')(
        filtered.length,
        dayTxs.length,
        formatRp(filteredSum, true)
      );
    }

    el.txList.innerHTML = '';
    if (filtered.length === 0) {
      el.txEmpty.hidden = false;
      el.txEmptyText.textContent = dayTxs.length === 0 ? t('emptyLedger') : t('emptyFilter');
      return;
    }

    el.txEmpty.hidden = true;
    const frag = document.createDocumentFragment();
    for (const tx of filtered) {
      const li = document.createElement('li');
      li.className = 'tx-row';
      if (tx.id === editingTxId) li.classList.add('is-editing');

      const timeEl = document.createElement('span');
      timeEl.className = 'tx-time tabular';
      timeEl.textContent = tx.time || '--:--';

      const mainEl = document.createElement('div');
      mainEl.className = 'tx-main';

      const noteEl = document.createElement('span');
      noteEl.className = 'tx-note';
      noteEl.textContent =
        tx.note || (tx.type === 'in' ? t('defaultSaleNote') : t('defaultExpenseNote'));

      const typeEl = document.createElement('span');
      typeEl.className = `tx-method ${tx.type === 'in' ? 'is-cash' : ''}`;
      typeEl.textContent = tx.type === 'in' ? t('typeInShort') : t('typeOutShort');

      mainEl.append(noteEl, typeEl);

      const amtEl = document.createElement('span');
      amtEl.className = `tx-amount tabular ${tx.type === 'in' ? 'is-in' : 'is-out'}`;
      amtEl.textContent = formatRp(tx.type === 'in' ? tx.amount : -tx.amount, true);

      const actionsEl = document.createElement('div');
      actionsEl.className = 'tx-row-actions';

      const editBtn = document.createElement('button');
      editBtn.type = 'button';
      editBtn.className = 'row-btn';
      editBtn.textContent = t('editBtn');
      editBtn.addEventListener('click', () => startEditTx(tx.id));

      const delBtn = document.createElement('button');
      delBtn.type = 'button';
      delBtn.className = 'row-btn is-delete';
      delBtn.textContent = t('deleteBtn');
      delBtn.addEventListener('click', () => deleteTx(tx.id));

      actionsEl.append(editBtn, delBtn);
      li.append(timeEl, mainEl, amtEl, actionsEl);
      frag.appendChild(li);
    }
    el.txList.appendChild(frag);
  }

  function startEditTx(id) {
    const tx = state.transactions.find((x) => x.id === id);
    if (!tx) return;
    state.entryMode = 'manual';
    editingTxId = id;
    renderEntryMode();
    el.txForm.querySelector(`input[name="txType"][value="${tx.type}"]`).checked = true;
    el.txAmount.value = formatInputDigits(tx.amount);
    el.txNote.value = tx.note || '';
    el.txError.hidden = true;
    el.editDraftBanner.hidden = false;
    updateLedgerPrimaryLabel();
    renderLedger();
    el.txAmount.focus();
  }

  function resetTxForm() {
    editingTxId = null;
    el.txAmount.value = '';
    el.txNote.value = '';
    el.txError.hidden = true;
    el.editDraftBanner.hidden = true;
    updateLedgerPrimaryLabel();
    renderLedger();
  }

  function saveManualTx() {
    const amount = parseRpInput(el.txAmount.value);
    if (amount <= 0) {
      el.txError.textContent = t('errAmount');
      el.txError.hidden = false;
      el.txAmount.focus();
      return;
    }
    el.txError.hidden = true;

    const type = el.txForm.querySelector('input[name="txType"]:checked').value;
    const note = el.txNote.value.trim();

    if (editingTxId) {
      const existing = state.transactions.find((x) => x.id === editingTxId);
      if (existing) {
        existing.type = type;
        existing.amount = amount;
        existing.note = note;
      }
      saveState();
      resetTxForm();
      showToast(t('toastUpdated'));
    } else {
      state.transactions.push({
        id: makeId('tx'),
        date: state.selectedDate,
        time: getNowTime(),
        type,
        amount,
        note,
        items: []
      });
      saveState();
      el.txAmount.value = '';
      el.txNote.value = '';
      renderLedger();
      showToast(t('toastSaved'));
      el.txAmount.focus();
    }
  }

  function deleteTx(id) {
    const idx = state.transactions.findIndex((x) => x.id === id);
    if (idx === -1) return;
    lastDeletedTx = { tx: state.transactions[idx], idx };
    state.transactions.splice(idx, 1);
    if (editingTxId === id) resetTxForm();
    saveState();
    renderLedger();
    showToast(t('toastDeleted'), () => {
      if (!lastDeletedTx) return;
      state.transactions.splice(lastDeletedTx.idx, 0, lastDeletedTx.tx);
      lastDeletedTx = null;
      saveState();
      renderLedger();
      showToast(t('toastRestored'));
    });
  }

  function buildWhatsAppSummary() {
    const dayTxs = getDayTransactions(state.selectedDate);
    const stats = computeDayStats(dayTxs);
    const name = state.warungName.trim() || 'LakuHarian';
    const soldOutNames = state.tags
      .filter((tg) => !tg.inStock || (tg.stockQty !== null && tg.stockQty <= 0))
      .map((tg) => tg.name);

    if (state.lang === 'en') {
      const lines = [
        `*${name} — Daily Summary (${state.selectedDate})*`,
        `Net: ${formatRp(stats.net, stats.net < 0)}`,
        `Sales: ${formatRp(stats.totalIn)} | Expenses: ${formatRp(stats.totalOut)}`,
        `Entries: ${dayTxs.length}`
      ];
      if (soldOutNames.length) lines.push(`Sold out: ${soldOutNames.join(', ')}`);
      lines.push('— Recorded with LakuHarian');
      return lines.join('\n');
    }
    const lines = [
      `*${name} — Ringkasan Kas (${state.selectedDate})*`,
      `Bersih: ${formatRp(stats.net, stats.net < 0)}`,
      `Masuk: ${formatRp(stats.totalIn)} | Keluar: ${formatRp(stats.totalOut)}`,
      `Jumlah transaksi: ${dayTxs.length}`
    ];
    if (soldOutNames.length) lines.push(`Menu habis: ${soldOutNames.join(', ')}`);
    lines.push('— Dicatat dengan LakuHarian');
    return lines.join('\n');
  }

  function exportCsv() {
    const rows = [
      ['Tanggal', 'Waktu', 'Jenis', 'Jumlah_Rp', 'Catatan'],
      ...state.transactions.map((tx) => [
        tx.date,
        tx.time || '',
        tx.type === 'in' ? 'Masuk' : 'Keluar',
        String(tx.amount),
        `"${String(tx.note || '').replace(/"/g, '""')}"`
      ])
    ];
    const csv = '\uFEFF' + rows.map((r) => r.join(',')).join('\r\n');
    downloadBlob(csv, `lakuharian-kas-${state.selectedDate}.csv`, 'text/csv;charset=utf-8;');
    showToast(t('toastCsvDone'));
  }

  function downloadBlob(content, filename, mimeType) {
    const blob = new Blob([content], { type: mimeType });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = filename;
    document.body.appendChild(a);
    a.click();
    a.remove();
    setTimeout(() => URL.revokeObjectURL(url), 1000);
  }

  // ==================== MENU, STOCK & PRICE TAGS ====================
  function renderTags() {
    const availableCount = state.tags.filter(
      (tg) => tg.inStock && (tg.stockQty === null || tg.stockQty > 0)
    ).length;
    const soldOutCount = state.tags.length - availableCount;
    el.tagsScopeMeta.textContent = t('stockMeta')(availableCount, soldOutCount);
    el.hideSoldoutPrint.checked = Boolean(state.hideSoldoutPrint);

    // 1. Stock Board
    el.stockList.innerHTML = '';
    if (state.tags.length === 0) {
      el.stockEmpty.hidden = false;
    } else {
      el.stockEmpty.hidden = true;
      const frag = document.createDocumentFragment();
      for (const item of state.tags) {
        const isOut = !item.inStock || (item.stockQty !== null && item.stockQty <= 0);
        const li = document.createElement('li');
        li.className = `stock-row${isOut ? ' is-soldout' : ''}${
          item.id === editingTagId ? ' is-selected' : ''
        }`;

        const info = document.createElement('div');
        info.className = 'stock-info';
        const nameEl = document.createElement('span');
        nameEl.className = 'stock-name';
        nameEl.textContent = item.name;
        const subEl = document.createElement('span');
        subEl.className = 'stock-sub tabular';
        const qtyText =
          item.stockQty !== null ? ` · ${t('stockLeft')(item.stockQty)}` : '';
        subEl.textContent = `${formatRp(item.price)} ${item.unit || ''}${qtyText}`.trim();
        info.append(nameEl, subEl);

        const toggleBtn = document.createElement('button');
        toggleBtn.type = 'button';
        toggleBtn.className = `stock-toggle-btn ${isOut ? 'is-soldout' : 'is-available'}`;
        toggleBtn.textContent = isOut ? t('soldOutOpt') : t('inStockOpt');
        toggleBtn.addEventListener('click', () => {
          if (isOut) {
            item.inStock = true;
            if (item.stockQty === 0) item.stockQty = 10;
          } else {
            item.inStock = false;
          }
          saveState();
          renderTags();
          renderQuickMenu();
          renderCart();
        });

        const editBtn = document.createElement('button');
        editBtn.type = 'button';
        editBtn.className = 'row-btn';
        editBtn.textContent = t('editBtn');
        editBtn.addEventListener('click', () => startEditTag(item.id));

        li.append(info, toggleBtn, editBtn);
        frag.appendChild(li);
      }
      el.stockList.appendChild(frag);
    }

    // 2. Printable A4 Sheet
    const perPage = Number(state.tagLayout) || 8;
    el.printSheet.className = `a4-sheet layout-${perPage} theme-${state.tagTheme}`;
    el.printSheet.innerHTML = '';

    el.tagLayoutBtns.forEach((btn) => {
      const active = Number(btn.dataset.tagLayout) === perPage;
      btn.classList.toggle('is-active', active);
      btn.setAttribute('aria-pressed', String(active));
    });
    el.tagThemeBtns.forEach((btn) => {
      const active = btn.dataset.tagTheme === state.tagTheme;
      btn.classList.toggle('is-active', active);
      btn.setAttribute('aria-pressed', String(active));
    });

    const printableTags = state.hideSoldoutPrint
      ? state.tags.filter((tg) => tg.inStock && (tg.stockQty === null || tg.stockQty > 0))
      : state.tags;

    if (printableTags.length === 0) {
      const empty = document.createElement('div');
      empty.className = 'empty-state';
      empty.style.gridColumn = '1 / -1';
      empty.textContent = t('emptyPrintSheet');
      el.printSheet.appendChild(empty);
    } else {
      const warungClean = state.warungName.replace(/\s*\(Contoh\)\s*/i, '').trim();
      const frag = document.createDocumentFragment();
      for (const tag of printableTags) {
        const card = document.createElement('button');
        card.type = 'button';
        card.className = 'price-tag-card';
        if (tag.id === editingTagId) card.classList.add('is-selected');
        card.addEventListener('click', () => startEditTag(tag.id));

        const top = document.createElement('div');
        const nameEl = document.createElement('div');
        nameEl.className = 'tag-card-name';
        nameEl.textContent = tag.name;
        top.appendChild(nameEl);

        if (tag.note) {
          const noteEl = document.createElement('div');
          noteEl.className = 'tag-card-note';
          noteEl.textContent = tag.note;
          top.appendChild(noteEl);
        }

        const bottom = document.createElement('div');
        const priceRow = document.createElement('div');
        priceRow.className = 'tag-card-price-row';

        const priceEl = document.createElement('span');
        priceEl.className = 'tag-card-price tabular';
        priceEl.textContent = formatRp(tag.price);

        const unitEl = document.createElement('span');
        unitEl.className = 'tag-card-unit';
        unitEl.textContent = tag.unit || '';

        priceRow.append(priceEl, unitEl);
        bottom.appendChild(priceRow);

        if (warungClean) {
          const shopEl = document.createElement('div');
          shopEl.className = 'tag-card-warung';
          shopEl.textContent = warungClean;
          bottom.appendChild(shopEl);
        }

        card.append(top, bottom);
        frag.appendChild(card);
      }
      el.printSheet.appendChild(frag);
    }

    renderItemSuggestions();
    renderShoppingList();
  }

  // ==================== MORNING SHOPPING LIST ====================
  function getAutoShoppingItems() {
    return state.tags.filter(
      (tg) => !tg.inStock || (tg.stockQty !== null && tg.stockQty <= 3)
    );
  }

  function renderShoppingList() {
    const autoItems = getAutoShoppingItems();
    const checkedSet = new Set(state.shoppingAutoChecked || []);
    el.shoppingList.innerHTML = '';

    const totalItems = autoItems.length + state.shoppingCustom.length;
    if (totalItems === 0) {
      el.shoppingEmpty.hidden = false;
      return;
    }
    el.shoppingEmpty.hidden = true;
    const frag = document.createDocumentFragment();

    for (const item of autoItems) {
      const isDone = checkedSet.has(item.id);
      const isOut = !item.inStock || (item.stockQty !== null && item.stockQty <= 0);
      const li = document.createElement('li');
      li.className = `check-item${isDone ? ' is-done' : ''}`;

      const label = document.createElement('label');
      label.className = 'check-label';
      const cb = document.createElement('input');
      cb.type = 'checkbox';
      cb.checked = isDone;
      cb.addEventListener('change', () => {
        const next = new Set(state.shoppingAutoChecked || []);
        if (cb.checked) next.add(item.id);
        else next.delete(item.id);
        state.shoppingAutoChecked = Array.from(next);
        saveState();
        renderShoppingList();
      });

      const span = document.createElement('span');
      span.className = 'check-text';
      span.textContent = item.name;
      label.append(cb, span);

      const badge = document.createElement('span');
      badge.className = 'shop-auto-tag tabular';
      badge.textContent = isOut ? t('soldOutOpt') : t('stockLeft')(item.stockQty);

      li.append(label, badge);
      frag.appendChild(li);
    }

    for (const custom of state.shoppingCustom) {
      const li = document.createElement('li');
      li.className = `check-item${custom.done ? ' is-done' : ''}`;

      const label = document.createElement('label');
      label.className = 'check-label';
      const cb = document.createElement('input');
      cb.type = 'checkbox';
      cb.checked = Boolean(custom.done);
      cb.addEventListener('change', () => {
        custom.done = cb.checked;
        saveState();
        renderShoppingList();
      });
      const span = document.createElement('span');
      span.className = 'check-text';
      span.textContent = custom.text;
      label.append(cb, span);

      const del = document.createElement('button');
      del.type = 'button';
      del.className = 'row-btn is-delete';
      del.textContent = t('deleteBtn');
      del.addEventListener('click', () => {
        state.shoppingCustom = state.shoppingCustom.filter((x) => x.id !== custom.id);
        saveState();
        renderShoppingList();
      });

      li.append(label, del);
      frag.appendChild(li);
    }

    el.shoppingList.appendChild(frag);
  }

  // ==================== KASBON (CUSTOMER TABS) ====================
  function renderKasbon() {
    let unpaidTotal = 0;
    let paidTotal = 0;
    let unpaidCount = 0;
    for (const k of state.kasbon) {
      if (k.paid) paidTotal += k.amount;
      else {
        unpaidTotal += k.amount;
        unpaidCount += 1;
      }
    }

    el.kasbonScopeMeta.textContent = t('kasbonMeta')(unpaidCount);
    el.statKasbonUnpaid.textContent = formatRp(unpaidTotal);
    el.statKasbonPaid.textContent = formatRp(paidTotal);

    el.kasbonFilterBtns.forEach((btn) => {
      btn.classList.toggle('is-active', btn.dataset.kasbonFilter === state.kasbonFilter);
    });

    const filtered = state.kasbon.filter((k) => {
      if (state.kasbonFilter === 'unpaid') return !k.paid;
      if (state.kasbonFilter === 'paid') return k.paid;
      return true;
    });

    el.kasbonList.innerHTML = '';
    if (filtered.length === 0) {
      el.kasbonEmpty.hidden = false;
      return;
    }
    el.kasbonEmpty.hidden = true;

    const frag = document.createDocumentFragment();
    for (const k of filtered) {
      const li = document.createElement('li');
      li.className = 'tx-row';

      const dateEl = document.createElement('span');
      dateEl.className = 'tx-time tabular';
      dateEl.textContent = k.date;

      const mainEl = document.createElement('div');
      mainEl.className = 'tx-main';
      const nameEl = document.createElement('span');
      nameEl.className = 'tx-note';
      nameEl.textContent = k.name;
      const noteEl = document.createElement('span');
      noteEl.className = 'tx-method';
      noteEl.textContent = k.note || (k.paid ? t('kasbonFilterPaid') : t('kasbonFilterUnpaid'));
      mainEl.append(nameEl, noteEl);

      const amtEl = document.createElement('span');
      amtEl.className = `tx-amount tabular ${k.paid ? 'is-in' : 'is-out'}`;
      amtEl.textContent = formatRp(k.amount);

      const actionsEl = document.createElement('div');
      actionsEl.className = 'tx-row-actions';

      if (!k.paid) {
        const payBtn = document.createElement('button');
        payBtn.type = 'button';
        payBtn.className = 'kasbon-pay-btn';
        payBtn.textContent = t('markPaidBtn');
        payBtn.addEventListener('click', () => markKasbonPaid(k.id));

        const waBtn = document.createElement('button');
        waBtn.type = 'button';
        waBtn.className = 'row-btn';
        waBtn.textContent = t('remindWaBtn');
        waBtn.addEventListener('click', () => remindKasbonWa(k));

        actionsEl.append(payBtn, waBtn);
      } else {
        const paidSpan = document.createElement('span');
        paidSpan.className = 'kasbon-paid-label';
        paidSpan.textContent = t('kasbonFilterPaid');
        actionsEl.appendChild(paidSpan);
      }

      const delBtn = document.createElement('button');
      delBtn.type = 'button';
      delBtn.className = 'row-btn is-delete';
      delBtn.textContent = t('deleteBtn');
      delBtn.addEventListener('click', () => {
        state.kasbon = state.kasbon.filter((x) => x.id !== k.id);
        saveState();
        renderKasbon();
        showToast(t('toastKasbonDeleted'));
      });
      actionsEl.appendChild(delBtn);

      li.append(dateEl, mainEl, amtEl, actionsEl);
      frag.appendChild(li);
    }
    el.kasbonList.appendChild(frag);
  }

  function markKasbonPaid(id) {
    const k = state.kasbon.find((x) => x.id === id);
    if (!k || k.paid) return;
    k.paid = true;
    k.paidDate = getTodayISO();
    const txId = makeId('tx');
    state.transactions.push({
      id: txId,
      date: getTodayISO(),
      time: getNowTime(),
      type: 'in',
      amount: k.amount,
      note: `Kasbon lunas: ${k.name}${k.note ? ' (' + k.note + ')' : ''}`,
      items: []
    });
    saveState();
    renderKasbon();
    renderLedger();
    showToast(t('toastKasbonPaid'), () => {
      k.paid = false;
      k.paidDate = null;
      state.transactions = state.transactions.filter((tx) => tx.id !== txId);
      saveState();
      renderKasbon();
      renderLedger();
      showToast(t('toastRestored'));
    });
  }

  function remindKasbonWa(k) {
    const shop = state.warungName.replace(/\s*\(Contoh\)\s*/i, '').trim() || 'Warung';
    const msg =
      state.lang === 'en'
        ? `Hi ${k.name}, friendly reminder of your tab at ${shop} for ${formatRp(k.amount)}${k.note ? ` (${k.note})` : ''}. Thank you!`
        : `Halo ${k.name}, izin mengingatkan catatan kasbon di ${shop} sebesar ${formatRp(k.amount)}${k.note ? ` (${k.note})` : ''}. Terima kasih banyak!`;
    let phoneDigits = String(k.phone || '').replace(/[^\d]/g, '');
    if (phoneDigits.startsWith('0')) phoneDigits = '62' + phoneDigits.slice(1);
    const url = phoneDigits
      ? `https://wa.me/${phoneDigits}?text=${encodeURIComponent(msg)}`
      : `https://wa.me/?text=${encodeURIComponent(msg)}`;
    window.open(url, '_blank', 'noopener');
  }

  // ==================== STARTER TEMPLATES ====================
  const TEMPLATES = {
    nasi: [
      { name: 'Nasi Campur', price: 15000, unit: '/porsi', note: 'Ayam + sayur + sambal', inStock: true, stockQty: 20 },
      { name: 'Nasi Ayam Lalapan', price: 18000, unit: '/porsi', note: 'Ayam goreng + lalapan', inStock: true, stockQty: 15 },
      { name: 'Soto Ayam', price: 14000, unit: '/mangkok', note: 'Bisa tambah nasi', inStock: true, stockQty: 12 },
      { name: 'Es Teh Manis', price: 4000, unit: '/gelas', note: 'Panas / dingin', inStock: true, stockQty: null },
      { name: 'Kopi Bali', price: 5000, unit: '/gelas', note: 'Tubruk', inStock: true, stockQty: null },
      { name: 'Gorengan', price: 2000, unit: '/pcs', note: 'Tempe / tahu / bakwan', inStock: true, stockQty: 25 }
    ],
    kopi: [
      { name: 'Kopi Bali Tubruk', price: 5000, unit: '/gelas', note: 'Panas / es', inStock: true, stockQty: null },
      { name: 'Kopi Susu', price: 8000, unit: '/gelas', note: 'Panas / es', inStock: true, stockQty: null },
      { name: 'Es Teh Manis', price: 4000, unit: '/gelas', note: 'Segar', inStock: true, stockQty: null },
      { name: 'Es Jeruk Peras', price: 7000, unit: '/gelas', note: 'Jeruk asli', inStock: true, stockQty: null },
      { name: 'Mie Goreng Telur', price: 12000, unit: '/porsi', note: 'Pedas / biasa', inStock: true, stockQty: null },
      { name: 'Pisang Goreng', price: 2500, unit: '/pcs', note: 'Hangat', inStock: true, stockQty: 20 }
    ],
    kelontong: [
      { name: 'Beras 1 kg', price: 15000, unit: '/kg', note: 'Beras lokal', inStock: true, stockQty: 25 },
      { name: 'Minyak Goreng 1 L', price: 17000, unit: '/pcs', note: 'Kemasan pouch', inStock: true, stockQty: 12 },
      { name: 'Telur Ayam (10 butir)', price: 22000, unit: '/pack', note: 'Segar', inStock: true, stockQty: 10 },
      { name: 'Air Galon Isi Ulang', price: 6000, unit: '/galon', note: 'Bawa galon', inStock: true, stockQty: 15 },
      { name: 'Gas LPG 3 kg', price: 22000, unit: '/tabung', note: 'Tukar tabung', inStock: true, stockQty: 8 },
      { name: 'Mie Instan', price: 3500, unit: '/bks', note: 'Goreng / kuah', inStock: true, stockQty: 40 }
    ],
    blank: []
  };

  function applyStarterTemplate(key) {
    const list = TEMPLATES[key] || [];
    state.isSample = false;
    if (state.warungName.includes('(Contoh)')) state.warungName = '';
    state.transactions = [];
    state.kasbon = [];
    state.shoppingCustom = [];
    state.shoppingAutoChecked = [];
    state.checklistDoneByDate = {};
    state.tags = list.map((item) => ({ ...item, id: makeId('tag') }));
    cart.clear();
    editingTxId = null;
    editingTagId = null;
    saveState();
    el.templateModal.close();
    renderAll();
    showToast(key === 'blank' ? t('toastSampleCleared') : t('toastTemplateLoaded'));
  }

  function startEditTag(id) {
    const tag = state.tags.find((x) => x.id === id);
    if (!tag) return;
    editingTagId = id;
    el.tagName.value = tag.name;
    el.tagPrice.value = formatInputDigits(tag.price);
    el.tagUnit.value = tag.unit || '';
    el.tagStockQty.value = tag.stockQty !== null && tag.stockQty !== undefined ? String(tag.stockQty) : '';
    el.tagStatus.value = tag.inStock ? 'in_stock' : 'sold_out';
    el.tagNote.value = tag.note || '';
    el.tagError.hidden = true;
    el.tagEditBanner.hidden = false;
    el.tagDeleteBtn.hidden = false;
    el.tagSubmitBtn.textContent = t('updateTagBtn');
    renderTags();
    el.tagName.focus();
  }

  function resetTagForm() {
    editingTagId = null;
    el.tagName.value = '';
    el.tagPrice.value = '';
    el.tagUnit.value = '';
    el.tagStockQty.value = '';
    el.tagStatus.value = 'in_stock';
    el.tagNote.value = '';
    el.tagError.hidden = true;
    el.tagEditBanner.hidden = true;
    el.tagDeleteBtn.hidden = true;
    el.tagSubmitBtn.textContent = t('addTagBtn');
    renderTags();
  }

  // ==================== QRIS OFFLINE IMAGE & MODAL ====================
  function renderQrisStatus() {
    const hasQris = Boolean(state.qrisImageData);
    el.qrisStatusText.textContent = hasQris ? t('qrisReady') : t('qrisNotSet');
    el.removeQrisBtn.hidden = !hasQris;

    el.qrisPreviewImg.hidden = !hasQris;
    el.qrisEmptyState.hidden = hasQris;
    el.qrisReplaceWrap.hidden = !hasQris;
    if (hasQris) {
      el.qrisPreviewImg.src = state.qrisImageData;
    } else {
      el.qrisPreviewImg.removeAttribute('src');
    }
  }

  function openQrisModal(amountOverride = 0) {
    const shop = state.warungName.replace(/\s*\(Contoh\)\s*/i, '').trim() || 'LakuHarian';
    el.qrisModalShop.textContent = shop;
    if (amountOverride > 0) {
      el.qrisAmountBanner.hidden = false;
      el.qrisModalAmount.textContent = formatRp(amountOverride);
    } else {
      el.qrisAmountBanner.hidden = true;
    }
    renderQrisStatus();
    if (typeof el.qrisModal.showModal === 'function') {
      el.qrisModal.showModal();
    } else {
      el.qrisModal.setAttribute('open', '');
    }
  }

  function handleQrisUpload(file) {
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      const img = new Image();
      img.onload = () => {
        // Compress & resize to max 760px so it stays lightweight (~50KB) in phone storage
        const maxDim = 760;
        let w = img.width;
        let h = img.height;
        if (w > maxDim || h > maxDim) {
          const scale = maxDim / Math.max(w, h);
          w = Math.round(w * scale);
          h = Math.round(h * scale);
        }
        const canvas = document.createElement('canvas');
        canvas.width = w;
        canvas.height = h;
        const ctx = canvas.getContext('2d');
        ctx.fillStyle = '#FFFFFF';
        ctx.fillRect(0, 0, w, h);
        ctx.drawImage(img, 0, 0, w, h);
        state.qrisImageData = canvas.toDataURL('image/jpeg', 0.84);
        saveState();
        renderQrisStatus();
        showToast(t('toastQrisSaved'));
      };
      img.onerror = () => showToast(t('toastQrisErr'));
      img.src = String(reader.result);
    };
    reader.onerror = () => showToast(t('toastQrisErr'));
    reader.readAsDataURL(file);
  }

  // ==================== FULL-SCREEN SECTOR MODE ====================
  let activeFullscreenId = null;

  function setFullscreenSector(sectorId) {
    if (activeFullscreenId) {
      const prev = document.getElementById(activeFullscreenId);
      if (prev) prev.classList.remove('is-fullscreen');
    }

    if (!sectorId || activeFullscreenId === sectorId) {
      activeFullscreenId = null;
      document.body.classList.remove('has-fullscreen-sector');
    } else {
      const target = document.getElementById(sectorId);
      if (target) {
        target.classList.add('is-fullscreen');
        activeFullscreenId = sectorId;
        document.body.classList.add('has-fullscreen-sector');
      }
    }
    syncFullscreenButtons();
  }

  function syncFullscreenButtons() {
    el.focusToggleBtns.forEach((btn) => {
      const isOpen = btn.dataset.focusSector === activeFullscreenId;
      btn.setAttribute('aria-expanded', String(isOpen));
      const span = btn.querySelector('span');
      if (span) span.textContent = isOpen ? t('exitFullscreenBtn') : t('fullscreenBtn');
    });
  }

  // ==================== WARUNG CALCULATOR ====================
  let calcTokens = [];
  let calcCurrent = '0';
  let calcJustEvaluated = false;

  function evalCalcTokens(tokens) {
    if (!tokens.length) return 0;
    // Pass 1: * and /
    const pass1 = [Number(tokens[0]) || 0];
    for (let i = 1; i < tokens.length; i += 2) {
      const op = tokens[i];
      const next = Number(tokens[i + 1]);
      if (Number.isNaN(next)) break;
      if (op === '*') {
        pass1[pass1.length - 1] *= next;
      } else if (op === '/') {
        pass1[pass1.length - 1] = next === 0 ? 0 : pass1[pass1.length - 1] / next;
      } else {
        pass1.push(op, next);
      }
    }
    // Pass 2: + and -
    let result = pass1[0];
    for (let i = 1; i < pass1.length; i += 2) {
      const op = pass1[i];
      const next = pass1[i + 1];
      if (op === '+') result += next;
      else if (op === '-') result -= next;
    }
    return Number.isFinite(result) ? Math.round(result * 100) / 100 : 0;
  }

  function getCalcNumericValue() {
    if (calcTokens.length >= 2) {
      return evalCalcTokens([...calcTokens, calcCurrent]);
    }
    return Number(calcCurrent) || 0;
  }

  function renderCalc() {
    const prettyOps = { '*': '×', '/': '÷', '-': '−', '+': '+' };
    const exprParts = calcTokens.map((tok) => prettyOps[tok] || formatInputDigits(Number(tok)));
    el.calcExpr.textContent = exprParts.length ? exprParts.join(' ') : '\u00A0';

    const val = getCalcNumericValue();
    if (calcTokens.length === 0 && calcCurrent.includes('.')) {
      const [intPart, decPart] = calcCurrent.split('.');
      el.calcValue.textContent = `Rp ${formatInputDigits(Number(intPart) || 0) || '0'},${decPart}`;
    } else {
      el.calcValue.textContent = formatRp(val, val < 0);
    }
  }

  function handleCalcKey(key) {
    if (key === 'C') {
      calcTokens = [];
      calcCurrent = '0';
      calcJustEvaluated = false;
      renderCalc();
      return;
    }
    if (key === 'BACK') {
      if (calcJustEvaluated) {
        calcCurrent = '0';
        calcJustEvaluated = false;
      } else if (calcCurrent.length > 1) {
        calcCurrent = calcCurrent.slice(0, -1);
      } else {
        calcCurrent = '0';
      }
      renderCalc();
      return;
    }
    if (['+', '-', '*', '/'].includes(key)) {
      calcJustEvaluated = false;
      if (calcTokens.length && calcCurrent === '' ) {
        calcTokens[calcTokens.length - 1] = key;
      } else {
        calcTokens.push(calcCurrent || '0', key);
        calcCurrent = '';
      }
      renderCalc();
      return;
    }
    if (key === '=') {
      if (calcTokens.length) {
        const res = evalCalcTokens(
          calcCurrent === '' ? calcTokens.slice(0, -1) : [...calcTokens, calcCurrent]
        );
        calcTokens = [];
        calcCurrent = String(Math.max(0, Math.round(res)));
        calcJustEvaluated = true;
      }
      renderCalc();
      return;
    }
    if (key === '.') {
      if (calcJustEvaluated) {
        calcCurrent = '0.';
        calcJustEvaluated = false;
      } else if (!calcCurrent.includes('.')) {
        calcCurrent = (calcCurrent || '0') + '.';
      }
      renderCalc();
      return;
    }
    // Digits or '000'
    if (calcJustEvaluated) {
      calcCurrent = key === '000' ? '0' : key;
      calcJustEvaluated = false;
    } else if (calcCurrent === '0' || calcCurrent === '') {
      calcCurrent = key === '000' ? '0' : key;
    } else if (calcCurrent.length < 12) {
      calcCurrent += key;
    }
    renderCalc();
  }

  function applyCalcToLedger(txType) {
    const val = Math.max(0, Math.round(getCalcNumericValue()));
    if (val <= 0) return;
    el.calcModal.close();
    if (activeFullscreenId) setFullscreenSector(null);
    state.view = 'ledger';
    state.entryMode = 'manual';
    saveState();
    renderHeader();
    renderEntryMode();
    el.txForm.querySelector(`input[name="txType"][value="${txType}"]`).checked = true;
    el.txAmount.value = formatInputDigits(val);
    el.txError.hidden = true;
    el.txNote.focus();
    showToast(t('calcApplied'));
  }

  // ==================== CHECKLIST LOGIC ====================
  function getDoneSetForToday() {
    const arr = state.checklistDoneByDate[state.selectedDate] || [];
    return new Set(arr);
  }

  function setDoneSetForToday(set) {
    state.checklistDoneByDate[state.selectedDate] = Array.from(set);
    saveState();
  }

  function renderChecklist() {
    const doneSet = getDoneSetForToday();
    const total = state.checklistItems.length;
    const doneCount = state.checklistItems.filter((item) => doneSet.has(item.id)).length;
    const pct = total ? Math.round((doneCount / total) * 100) : 0;

    el.checklistScoreText.textContent = t('checklistMeta')(doneCount, total);
    el.readinessPct.textContent = `${pct}%`;
    el.readinessFill.style.width = `${pct}%`;
    el.readinessProgressbar.setAttribute('aria-valuenow', String(pct));

    const pillars = [
      { key: 'clean', title: t('pillarCleanFull'), short: t('pillarCleanShort') },
      { key: 'price', title: t('pillarPriceFull'), short: t('pillarPriceShort') },
      { key: 'cash', title: t('pillarCashFull'), short: t('pillarCashShort') }
    ];

    el.checklistGroups.innerHTML = '';
    el.pillarBreakdown.innerHTML = '';

    for (const pillar of pillars) {
      const items = state.checklistItems.filter((i) => i.pillar === pillar.key);
      const pDone = items.filter((i) => doneSet.has(i.id)).length;

      const bRow = document.createElement('div');
      bRow.className = 'pillar-breakdown-row';
      const dt = document.createElement('dt');
      dt.textContent = pillar.short;
      const dd = document.createElement('dd');
      dd.className = 'tabular';
      dd.textContent = `${pDone} / ${items.length}`;
      bRow.append(dt, dd);
      el.pillarBreakdown.appendChild(bRow);

      const card = document.createElement('section');
      card.className = 'pillar-card';

      const head = document.createElement('div');
      head.className = 'pillar-header';
      const h2 = document.createElement('h2');
      h2.textContent = pillar.title;
      const stat = document.createElement('span');
      stat.className = 'pillar-stat tabular';
      stat.textContent = `${pDone} / ${items.length}`;
      head.append(h2, stat);

      const ul = document.createElement('ul');
      ul.className = 'check-list';

      for (const item of items) {
        const isDone = doneSet.has(item.id);
        const li = document.createElement('li');
        li.className = `check-item${isDone ? ' is-done' : ''}`;

        const label = document.createElement('label');
        label.className = 'check-label';

        const cb = document.createElement('input');
        cb.type = 'checkbox';
        cb.checked = isDone;
        cb.addEventListener('change', () => {
          const next = getDoneSetForToday();
          if (cb.checked) next.add(item.id);
          else next.delete(item.id);
          setDoneSetForToday(next);
          renderChecklist();
        });

        const span = document.createElement('span');
        span.className = 'check-text';
        span.textContent = item.custom
          ? item.textId
          : state.lang === 'en'
            ? item.textEn
            : item.textId;

        label.append(cb, span);
        li.appendChild(label);

        if (item.custom) {
          const del = document.createElement('button');
          del.type = 'button';
          del.className = 'row-btn is-delete';
          del.textContent = t('deleteBtn');
          del.addEventListener('click', () => {
            state.checklistItems = state.checklistItems.filter((x) => x.id !== item.id);
            const next = getDoneSetForToday();
            next.delete(item.id);
            setDoneSetForToday(next);
            renderChecklist();
          });
          li.appendChild(del);
        }

        ul.appendChild(li);
      }

      card.append(head, ul);
      el.checklistGroups.appendChild(card);
    }
    renderQrisStatus();
  }

  // ==================== EVENT LISTENERS ====================
  function bindEvents() {
    el.warungInput.addEventListener('input', () => {
      state.warungName = el.warungInput.value;
      saveState();
      if (state.view === 'tags') renderTags();
    });

    el.clearSampleBtn.addEventListener('click', () => {
      if (typeof el.templateModal.showModal === 'function') el.templateModal.showModal();
      else el.templateModal.setAttribute('open', '');
    });
    el.openTemplatesBtn?.addEventListener('click', () => {
      if (typeof el.templateModal.showModal === 'function') el.templateModal.showModal();
      else el.templateModal.setAttribute('open', '');
    });
    el.closeTemplateBtn.addEventListener('click', () => el.templateModal.close());
    el.templateModal.addEventListener('click', (e) => {
      if (e.target === el.templateModal) el.templateModal.close();
    });
    el.templateCards.forEach((card) => {
      card.addEventListener('click', () => applyStarterTemplate(card.dataset.template));
    });

    // Mobile Sticky Dock
    el.mobileQuickSellBtn.addEventListener('click', () => {
      state.view = 'ledger';
      state.entryMode = 'quick';
      saveState();
      renderHeader();
      renderEntryMode();
      renderQuickMenu();
      renderCart();
      setFullscreenSector('sector-quick-sell');
    });
    el.mobileKasbonBtn.addEventListener('click', () => {
      if (activeFullscreenId) setFullscreenSector(null);
      state.view = 'kasbon';
      saveState();
      renderHeader();
      renderKasbon();
    });

    // Reload for new PWA version
    el.reloadPwaBtn.addEventListener('click', () => window.location.reload());

    el.navTabs.forEach((tab) => {
      tab.addEventListener('click', () => {
        state.view = tab.dataset.view;
        saveState();
        renderHeader();
        if (state.view === 'ledger') {
          renderQuickMenu();
          renderCart();
        }
        if (state.view === 'tags') renderTags();
        if (state.view === 'kasbon') renderKasbon();
        if (state.view === 'checklist') renderChecklist();
      });
    });

    el.langBtns.forEach((btn) => {
      btn.addEventListener('click', () => {
        state.lang = btn.dataset.lang;
        saveState();
        renderAll();
      });
    });

    // Date navigation
    el.dateInput.addEventListener('change', () => {
      if (el.dateInput.value) {
        state.selectedDate = el.dateInput.value;
        saveState();
        renderLedger();
        renderChecklist();
      }
    });
    el.datePrev.addEventListener('click', () => {
      state.selectedDate = shiftISO(state.selectedDate, -1);
      saveState();
      renderLedger();
      renderChecklist();
    });
    el.dateNext.addEventListener('click', () => {
      state.selectedDate = shiftISO(state.selectedDate, 1);
      saveState();
      renderLedger();
      renderChecklist();
    });
    el.dateToday.addEventListener('click', () => {
      state.selectedDate = getTodayISO();
      saveState();
      renderLedger();
      renderChecklist();
    });

    // Summary Range (Today / 7 Days / Month)
    el.summaryRangeBtns.forEach((btn) => {
      btn.addEventListener('click', () => {
        state.summaryRange = btn.dataset.summaryRange;
        saveState();
        renderLedger();
      });
    });

    // Shopping list add & WA share
    el.shoppingAddForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const text = el.shoppingNewInput.value.trim();
      if (!text) return;
      state.shoppingCustom.push({ id: makeId('sh'), text, done: false });
      el.shoppingNewInput.value = '';
      saveState();
      renderShoppingList();
    });

    el.shoppingWaBtn.addEventListener('click', () => {
      const checkedSet = new Set(state.shoppingAutoChecked || []);
      const lines = [];
      for (const item of getAutoShoppingItems()) {
        if (!checkedSet.has(item.id)) lines.push(`- ${item.name}`);
      }
      for (const custom of state.shoppingCustom) {
        if (!custom.done) lines.push(`- ${custom.text}`);
      }
      const shop = state.warungName.replace(/\s*\(Contoh\)\s*/i, '').trim() || 'LakuHarian';
      const header =
        state.lang === 'en'
          ? `*${shop} — Tomorrow's Shopping List*`
          : `*${shop} — Daftar Belanja Pasar*`;
      const body = lines.length ? lines.join('\n') : '-';
      window.open(`https://wa.me/?text=${encodeURIComponent(`${header}\n${body}`)}`, '_blank', 'noopener');
    });

    // Kasbon filters & form
    el.kasbonFilterBtns.forEach((btn) => {
      btn.addEventListener('click', () => {
        state.kasbonFilter = btn.dataset.kasbonFilter;
        saveState();
        renderKasbon();
      });
    });

    el.kasbonAmount.addEventListener('input', () => {
      el.kasbonAmount.value = formatInputDigits(parseRpInput(el.kasbonAmount.value));
    });

    el.kasbonForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const name = el.kasbonName.value.trim();
      const amount = parseRpInput(el.kasbonAmount.value);
      if (!name) {
        el.kasbonError.textContent = t('errKasbonName');
        el.kasbonError.hidden = false;
        el.kasbonName.focus();
        return;
      }
      if (amount <= 0) {
        el.kasbonError.textContent = t('errAmount');
        el.kasbonError.hidden = false;
        el.kasbonAmount.focus();
        return;
      }
      el.kasbonError.hidden = true;
      state.kasbon.unshift({
        id: makeId('kb'),
        name,
        phone: el.kasbonPhone.value.trim(),
        amount,
        note: el.kasbonNote.value.trim(),
        date: getTodayISO(),
        paid: false,
        paidDate: null
      });
      el.kasbonName.value = '';
      el.kasbonAmount.value = '';
      el.kasbonPhone.value = '';
      el.kasbonNote.value = '';
      saveState();
      renderKasbon();
      showToast(t('toastKasbonAdded'));
      el.kasbonName.focus();
    });

    // Filter pills
    el.filterBtns.forEach((btn) => {
      btn.addEventListener('click', () => {
        state.filter = btn.dataset.filter;
        saveState();
        renderLedger();
      });
    });

    // Entry Mode switch
    el.modeBtns.forEach((btn) => {
      btn.addEventListener('click', () => {
        state.entryMode = btn.dataset.entryMode;
        saveState();
        renderEntryMode();
      });
    });

    // Cart controls & Change Calculator
    el.cartClearBtn.addEventListener('click', () => {
      cart.clear();
      el.cashReceived.value = '';
      renderQuickMenu();
      renderCart();
    });

    [el.txAmount, el.tagPrice, el.cashReceived].forEach((input) => {
      input.addEventListener('input', () => {
        const val = parseRpInput(input.value);
        input.value = formatInputDigits(val);
        if (input === el.cashReceived) updateChangeDisplay();
      });
    });

    document.querySelectorAll('[data-cash-preset]').forEach((btn) => {
      btn.addEventListener('click', () => {
        el.cashReceived.value = formatInputDigits(Number(btn.dataset.cashPreset));
        updateChangeDisplay();
      });
    });
    document.querySelector('[data-cash-exact]')?.addEventListener('click', () => {
      el.cashReceived.value = formatInputDigits(getCartTotal());
      updateChangeDisplay();
    });

    // Quick amount chips for manual entry
    document.querySelectorAll('.chip-btn[data-add]').forEach((chip) => {
      chip.addEventListener('click', () => {
        const add = Number(chip.dataset.add) || 0;
        const current = parseRpInput(el.txAmount.value);
        el.txAmount.value = formatInputDigits(current + add);
        el.txError.hidden = true;
      });
    });

    // Primary Ledger Action Button (+ fullscreen mirrors)
    el.ledgerPrimaryBtn.addEventListener('click', () => {
      if (state.entryMode === 'quick') commitCartSale();
      else saveManualTx();
    });
    el.fsLedgerPrimaryBtn?.addEventListener('click', () => {
      if (state.entryMode === 'quick') commitCartSale();
      else saveManualTx();
    });
    el.fsLedgerQrisBtn?.addEventListener('click', () => {
      const amount =
        state.entryMode === 'quick' ? getCartTotal() : parseRpInput(el.txAmount.value);
      openQrisModal(amount);
    });

    // Full-screen sector buttons & Escape key
    el.focusToggleBtns.forEach((btn) => {
      btn.addEventListener('click', () => setFullscreenSector(btn.dataset.focusSector));
    });

    // Calculator modal
    el.openCalcBtn.addEventListener('click', () => {
      renderCalc();
      if (typeof el.calcModal.showModal === 'function') el.calcModal.showModal();
      else el.calcModal.setAttribute('open', '');
    });
    el.closeCalcBtn.addEventListener('click', () => el.calcModal.close());
    el.calcModal.addEventListener('click', (e) => {
      if (e.target === el.calcModal) el.calcModal.close();
    });
    el.calcKeys.forEach((keyBtn) => {
      keyBtn.addEventListener('click', () => handleCalcKey(keyBtn.dataset.calc));
    });
    el.calcUseIn.addEventListener('click', () => applyCalcToLedger('in'));
    el.calcUseOut.addEventListener('click', () => applyCalcToLedger('out'));

    window.addEventListener('keydown', (e) => {
      if (el.calcModal.open) {
        if (/^[0-9]$/.test(e.key) || ['+', '-', '*', '/', '.'].includes(e.key)) {
          e.preventDefault();
          handleCalcKey(e.key);
        } else if (e.key === 'Enter' || e.key === '=') {
          e.preventDefault();
          handleCalcKey('=');
        } else if (e.key === 'Backspace') {
          e.preventDefault();
          handleCalcKey('BACK');
        } else if (e.key === 'c' || e.key === 'C') {
          e.preventDefault();
          handleCalcKey('C');
        }
        return;
      }
      if (e.key === 'Escape' && activeFullscreenId) {
        setFullscreenSector(null);
      }
    });
    el.txForm.addEventListener('submit', (e) => {
      e.preventDefault();
      saveManualTx();
    });
    el.cancelEditBtn.addEventListener('click', resetTxForm);

    // QRIS buttons & uploads
    el.openQrisBtn.addEventListener('click', () => openQrisModal(getCartTotal()));
    el.ledgerQrisBtn.addEventListener('click', () => {
      const amount =
        state.entryMode === 'quick' ? getCartTotal() : parseRpInput(el.txAmount.value);
      openQrisModal(amount);
    });
    el.closeQrisBtn.addEventListener('click', () => el.qrisModal.close());
    el.qrisDoneBtn.addEventListener('click', () => el.qrisModal.close());
    el.qrisModal.addEventListener('click', (e) => {
      if (e.target === el.qrisModal) el.qrisModal.close();
    });

    [el.qrisFileInput, el.qrisModalFileInput, el.qrisReplaceFileInput].forEach((input) => {
      input.addEventListener('change', (e) => {
        const file = e.target.files?.[0];
        if (file) handleQrisUpload(file);
        input.value = '';
      });
    });

    el.removeQrisBtn.addEventListener('click', () => {
      state.qrisImageData = null;
      saveState();
      renderQrisStatus();
      showToast(t('toastQrisRemoved'));
    });

    // Exports & Backup
    el.waShareBtn.addEventListener('click', () => {
      const text = buildWhatsAppSummary();
      window.open(`https://wa.me/?text=${encodeURIComponent(text)}`, '_blank', 'noopener');
    });

    el.copySummaryBtn.addEventListener('click', async () => {
      const text = buildWhatsAppSummary();
      try {
        await navigator.clipboard.writeText(text);
        showToast(t('toastCopied'));
      } catch {
        const ta = document.createElement('textarea');
        ta.value = text;
        document.body.appendChild(ta);
        ta.select();
        document.execCommand('copy');
        ta.remove();
        showToast(t('toastCopied'));
      }
    });

    el.exportCsvBtn.addEventListener('click', exportCsv);

    el.backupJsonBtn.addEventListener('click', () => {
      downloadBlob(
        JSON.stringify(state, null, 2),
        `lakuharian-backup-${getTodayISO()}.json`,
        'application/json'
      );
      showToast(t('toastBackupDone'));
    });

    el.restoreJsonInput.addEventListener('change', (e) => {
      const file = e.target.files?.[0];
      if (!file) return;
      const reader = new FileReader();
      reader.onload = () => {
        try {
          const parsed = JSON.parse(String(reader.result));
          if (!parsed || !Array.isArray(parsed.transactions)) throw new Error('Invalid');
          state = { ...createInitialState(), ...parsed };
          saveState();
          renderAll();
          showToast(t('toastRestoreDone'));
        } catch {
          showToast(t('toastRestoreErr'));
        } finally {
          el.restoreJsonInput.value = '';
        }
      };
      reader.readAsText(file);
    });

    // Menu, Stock & Price Tag form
    el.restockAllBtn.addEventListener('click', () => {
      state.tags.forEach((tg) => {
        tg.inStock = true;
        if (tg.stockQty === 0) tg.stockQty = 10;
      });
      saveState();
      renderTags();
      renderQuickMenu();
      showToast(t('toastRestockedAll'));
    });

    el.hideSoldoutPrint.addEventListener('change', () => {
      state.hideSoldoutPrint = el.hideSoldoutPrint.checked;
      saveState();
      renderTags();
    });

    el.tagForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const name = el.tagName.value.trim();
      const price = parseRpInput(el.tagPrice.value);
      if (!name) {
        el.tagError.textContent = t('errTagName');
        el.tagError.hidden = false;
        el.tagName.focus();
        return;
      }
      if (price <= 0) {
        el.tagError.textContent = t('errTagPrice');
        el.tagError.hidden = false;
        el.tagPrice.focus();
        return;
      }
      el.tagError.hidden = true;

      const unit = el.tagUnit.value.trim();
      const note = el.tagNote.value.trim();
      const rawQty = el.tagStockQty.value.trim();
      const stockQty = rawQty === '' ? null : Math.max(0, parseInt(rawQty, 10) || 0);
      const inStock = el.tagStatus.value === 'in_stock' && (stockQty === null || stockQty > 0);

      if (editingTagId) {
        const existing = state.tags.find((x) => x.id === editingTagId);
        if (existing) {
          existing.name = name;
          existing.price = price;
          existing.unit = unit;
          existing.note = note;
          existing.stockQty = stockQty;
          existing.inStock = inStock;
        }
        saveState();
        resetTagForm();
        renderQuickMenu();
        renderCart();
        showToast(t('toastTagUpdated'));
      } else {
        state.tags.push({
          id: makeId('tag'),
          name,
          price,
          unit,
          note,
          stockQty,
          inStock
        });
        saveState();
        resetTagForm();
        renderQuickMenu();
        showToast(t('toastTagAdded'));
        el.tagName.focus();
      }
    });

    el.tagCancelEdit.addEventListener('click', resetTagForm);
    el.tagDeleteBtn.addEventListener('click', () => {
      if (!editingTagId) return;
      state.tags = state.tags.filter((x) => x.id !== editingTagId);
      cart.delete(editingTagId);
      saveState();
      resetTagForm();
      renderQuickMenu();
      renderCart();
      showToast(t('toastTagDeleted'));
    });

    el.tagLayoutBtns.forEach((btn) => {
      btn.addEventListener('click', () => {
        state.tagLayout = Number(btn.dataset.tagLayout) || 8;
        saveState();
        renderTags();
      });
    });

    el.tagThemeBtns.forEach((btn) => {
      btn.addEventListener('click', () => {
        state.tagTheme = btn.dataset.tagTheme;
        saveState();
        renderTags();
      });
    });

    el.printTagsBtn.addEventListener('click', () => window.print());

    // Checklist form & actions
    el.checkAddForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const text = el.checkNewText.value.trim();
      if (!text) return;
      state.checklistItems.push({
        id: makeId('chk'),
        pillar: el.checkNewPillar.value,
        textId: text,
        textEn: text,
        custom: true
      });
      el.checkNewText.value = '';
      saveState();
      renderChecklist();
      el.checkNewText.focus();
    });

    el.checklistResetBtn.addEventListener('click', () => {
      setDoneSetForToday(new Set());
      renderChecklist();
      showToast(t('toastCheckReset'));
    });

    el.checklistWaBtn.addEventListener('click', () => {
      const doneSet = getDoneSetForToday();
      const total = state.checklistItems.length;
      const done = state.checklistItems.filter((i) => doneSet.has(i.id)).length;
      const pct = total ? Math.round((done / total) * 100) : 0;
      const name = state.warungName.trim() || 'LakuHarian';
      const msg =
        state.lang === 'en'
          ? `*${name} — Opening Readiness (${state.selectedDate})*\nStatus: ${done}/${total} (${pct}%)\n— Checked with LakuHarian`
          : `*${name} — Cek Siap Buka (${state.selectedDate})*\nStatus: ${done}/${total} (${pct}%)\n— Dicek dengan LakuHarian`;
      window.open(`https://wa.me/?text=${encodeURIComponent(msg)}`, '_blank', 'noopener');
    });

    // PWA Install prompt (Android Chrome / Edge)
    window.addEventListener('beforeinstallprompt', (e) => {
      e.preventDefault();
      deferredInstallPrompt = e;
      el.installPwaBtn.hidden = false;
    });

    el.installPwaBtn.addEventListener('click', async () => {
      if (!deferredInstallPrompt) return;
      deferredInstallPrompt.prompt();
      await deferredInstallPrompt.userChoice;
      deferredInstallPrompt = null;
      el.installPwaBtn.hidden = true;
    });

    window.addEventListener('online', updateOnlineStatus);
    window.addEventListener('offline', updateOnlineStatus);
  }

  function renderAll() {
    applyI18n();
    renderHeader();
    renderEntryMode();
    renderQuickMenu();
    renderCart();
    renderLedger();
    renderTags();
    renderKasbon();
    renderChecklist();
    syncFullscreenButtons();
    updateOnlineStatus();
  }

  if ('serviceWorker' in navigator && location.protocol !== 'file:') {
    window.addEventListener('load', () => {
      navigator.serviceWorker
        .register('./sw.js')
        .then((reg) => {
          reg.addEventListener('updatefound', () => {
            const nw = reg.installing;
            if (!nw) return;
            nw.addEventListener('statechange', () => {
              if (nw.state === 'installed' && navigator.serviceWorker.controller) {
                el.updateBanner.hidden = false;
              }
            });
          });
        })
        .catch(() => {});
    });
  }

  bindEvents();
  renderAll();
})();
