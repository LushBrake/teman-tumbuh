// Teman Tumbuh ? filter, pencarian, dan panduan aktivitas
const activities = [
  { title: 'Berburu Warna di Rumah', category: 'Bahasa', age: '3-4', emoji: '🌈', time: '15 menit', desc: 'Ajak anak mencari benda berdasarkan warna sambil mengenal nama dan cirinya.', goal: 'Mengenal warna, memperkaya kosakata, dan melatih pengamatan.', tools: ['Benda-benda aman di rumah', 'Keranjang kecil (opsional)'], steps: ['Pilih satu warna bersama anak.', 'Ajak anak mencari 3-5 benda dengan warna tersebut.', 'Sebut nama benda dan warnanya, lalu bergantian memilih warna baru.'] },
  { title: 'Pasangkan Bentuk', category: 'Berhitung', age: '3-4', emoji: '🔺', time: '15 menit', desc: 'Mencocokkan bentuk sederhana dengan benda yang ditemukan di sekitar.', goal: 'Mengenali bentuk dasar dan mengelompokkan benda.', tools: ['Kertas', 'Krayon', 'Benda berbentuk lingkaran, persegi, atau segitiga'], steps: ['Gambar bentuk besar di atas kertas.', 'Ajak anak mencari benda yang bentuknya mirip.', 'Kelompokkan dan hitung benda yang ditemukan.'] },
  { title: 'Cerita dari Gambar', category: 'Membaca', age: '3-4', emoji: '🖼️', time: '10 menit', desc: 'Gunakan satu gambar untuk mengajak anak menamai objek dan membuat cerita pendek.', goal: 'Membangun minat bercerita, menyimak, dan kosakata baru.', tools: ['Buku bergambar atau foto pilihan'], steps: ['Amati gambar bersama selama beberapa saat.', 'Tanyakan apa yang dilihat dan dirasakan tokohnya.', 'Buat cerita bergantian satu kalimat demi satu kalimat.'] },
  { title: 'Toko-Tokoan Angka', category: 'Berhitung', age: '5-6', emoji: '🛒', time: '20 menit', desc: 'Bermain jual beli sederhana untuk mengenal angka, jumlah, dan giliran.', goal: 'Melatih berhitung awal, komunikasi, dan interaksi sosial.', tools: ['Mainan atau benda rumah', 'Kertas sebagai uang mainan'], steps: ['Susun beberapa benda sebagai barang dagangan.', 'Beri harga 1-5 dan tukar peran sebagai penjual/pembeli.', 'Hitung barang dan uang mainan bersama.'] },
  { title: 'Huruf dari Namaku', category: 'Menulis', age: '5-6', emoji: '✍️', time: '20 menit', desc: 'Susun huruf nama anak dengan bahan yang mudah ditemukan di rumah.', goal: 'Mengenali bentuk huruf dalam nama dan melatih koordinasi tangan.', tools: ['Kertas', 'Krayon atau pensil warna', 'Potongan kertas (opsional)'], steps: ['Tuliskan nama anak dengan huruf besar.', 'Ajak anak menelusuri bentuk tiap huruf dengan jari.', 'Hias atau susun huruf dengan potongan kertas.'] },
  { title: 'Panggung Cerita Boneka', category: 'Bahasa', age: '5-6', emoji: '🎭', time: '20 menit', desc: 'Buat tokoh sederhana dan ajak anak bercerita dengan suaranya sendiri.', goal: 'Melatih keberanian berbicara, imajinasi, dan urutan cerita.', tools: ['Boneka atau kaus kaki bersih', 'Kain kecil sebagai panggung'], steps: ['Pilih tokoh dan beri nama bersama.', 'Mulai cerita dengan masalah sederhana.', 'Ajak anak melanjutkan dan menentukan akhir cerita.'] },
  { title: 'Misi Pola Berulang', category: 'Berhitung', age: '7-8', emoji: '🧩', time: '20 menit', desc: 'Temukan pola berulang dari benda atau gambar, lalu ciptakan pola baru.', goal: 'Mengembangkan penalaran, pengenalan pola, dan kemampuan menjelaskan.', tools: ['Kancing besar atau balok', 'Kertas dan pensil'], steps: ['Buat pola sederhana, misalnya merah-biru-merah-biru.', 'Minta anak menebak benda selanjutnya dan menjelaskan alasannya.', 'Tantang anak membuat pola sendiri untuk ditebak bersama.'] },
  { title: 'Jurnal Penjelajah', category: 'Menulis', age: '7-8', emoji: '📝', time: '25 menit', desc: 'Catat temuan kecil dari halaman rumah atau perjalanan singkat.', goal: 'Melatih menulis kalimat, mengamati, dan menyampaikan gagasan.', tools: ['Buku catatan', 'Pensil dan alat gambar'], steps: ['Amati satu hal menarik di sekitar.', 'Gambar temuan itu dan tulis 2-3 kalimat tentangnya.', 'Ceritakan hasil jurnal kepada anggota keluarga.'] },
  { title: 'Kartu Kebaikan', category: 'Karakter', age: '7-8', emoji: '💌', time: '15 menit', desc: 'Buat kartu apresiasi untuk seseorang yang sudah melakukan kebaikan.', goal: 'Menumbuhkan empati, rasa terima kasih, dan kepedulian.', tools: ['Kertas warna', 'Krayon atau alat tulis'], steps: ['Ingat satu kebaikan yang dilakukan seseorang hari ini.', 'Gambar atau tuliskan ucapan terima kasih.', 'Berikan kartu dan ceritakan alasan memilih orang tersebut.'] },
  { title: 'Giliran Jadi Pemimpin', category: 'Karakter', age: '5-6', emoji: '🌟', time: '15 menit', desc: 'Bergantian menentukan permainan dan memandu anggota keluarga.', goal: 'Melatih kemandirian, menunggu giliran, dan menghargai ide.', tools: ['Permainan sederhana pilihan bersama'], steps: ['Pilih permainan yang disepakati.', 'Anak memandu satu ronde dan orang dewasa mengikuti.', 'Berganti peran, lalu ceritakan bagian yang paling disukai.'] }
];
let activeCategory = 'Semua';
let activeAge = 'Semua';

const grid = document.getElementById('activityGrid');
const empty = document.getElementById('emptyState');

function render() {
  const term = document
    .getElementById('searchInput')
    .value.trim()
    .toLocaleLowerCase('id');
  const results = activities.filter((activity) =>
    (activeCategory === 'Semua' || activity.category === activeCategory) &&
    (activeAge === 'Semua' || activity.age.replace('-', '-') === activeAge) &&
    (!term ||
      `${activity.title} ${activity.category} ${activity.desc}`
        .toLocaleLowerCase('id')
        .includes(term))
  );

  grid.innerHTML = results
    .map(
      (activity) => `
        <div class="col-md-6 col-lg-4">
          <article class="activity-card">
            <div class="activity-visual" aria-hidden="true">${activity.emoji}</div>
            <div class="activity-body">
              <span class="tag">${activity.category}</span>
              <h3>${activity.title}</h3>
              <p>${activity.desc}</p>
              <div class="activity-meta">
                <span>👧 ${activity.age} tahun</span>
                <span>◷ ${activity.time}</span>
              </div>
              <button
                class="btn btn-outline-dark btn-sm mt-3"
                data-activity="${activities.indexOf(activity)}"
              >
                Lihat panduan →
              </button>
            </div>
          </article>
        </div>
      `
    )
    .join('');

  empty.style.display = results.length ? 'none' : 'block';
  grid.style.display = results.length ? 'flex' : 'none';

  grid.querySelectorAll('[data-activity]').forEach((button) => {
    button.addEventListener('click', () => {
      showActivity(Number(button.dataset.activity));
    });
  });
}

function showActivity(index) {
  const activity = activities[index];

  document.getElementById('modalEmoji').textContent = activity.emoji;
  document.getElementById('modalCategory').textContent = activity.category;
  document.getElementById('modalTitle').textContent = activity.title;
  document.getElementById('modalDescription').textContent = activity.desc;
  document.getElementById('modalAge').textContent = `${activity.age} tahun`;
  document.getElementById('modalTime').textContent = activity.time;
  document.getElementById('modalGoal').textContent = activity.goal;
  document.getElementById('modalTools').innerHTML = activity.tools
    .map((tool) => `<li>${tool}</li>`)
    .join('');
  document.getElementById('modalSteps').innerHTML = activity.steps
    .map((step) => `<li>${step}</li>`)
    .join('');

  bootstrap.Modal.getOrCreateInstance(
    document.getElementById('activityModal')
  ).show();
}

document.querySelectorAll('[data-filter]').forEach((button) => {
  button.addEventListener('click', () => {
    document
      .querySelectorAll('[data-filter]')
      .forEach((filterButton) => filterButton.classList.remove('active'));
    button.classList.add('active');
    activeCategory = button.dataset.filter;
    render();
  });
});

document.querySelectorAll('.age-filter').forEach((button) => {
  button.addEventListener('click', () => {
    document
      .querySelectorAll('.age-filter')
      .forEach((filterButton) => filterButton.classList.remove('active'));
    button.classList.add('active');
    activeAge = button.dataset.age;
    render();
  });
});

document.querySelectorAll('[data-age-link]').forEach((element) => {
  const chooseAge = () => {
    activeAge = element.dataset.ageLink;
    document.querySelectorAll('.age-filter').forEach((filterButton) => {
      filterButton.classList.toggle(
        'active',
        filterButton.dataset.age === activeAge
      );
    });
    render();
  };

  element.addEventListener('click', chooseAge);

  if (element.tagName === 'ARTICLE') {
    element.addEventListener('keydown', (event) => {
      if (event.key === 'Enter' || event.key === ' ') {
        event.preventDefault();
        chooseAge();
        document.getElementById('belajar').scrollIntoView();
      }
    });
  }
});

document.getElementById('searchInput').addEventListener('input', render);
document.getElementById('year').textContent = new Date().getFullYear();
render();

const navMenu = document.getElementById('navMenu');
const navToggle = document.getElementById('navToggle');

navToggle.addEventListener('click', () => {
  const isOpen = navMenu.classList.toggle('show');
  navToggle.setAttribute('aria-expanded', String(isOpen));
  navToggle.setAttribute(
    'aria-label',
    isOpen ? 'Tutup navigasi' : 'Buka navigasi'
  );
});

document
  .querySelectorAll('#navMenu .nav-link, #navMenu .btn')
  .forEach((link) => {
    link.addEventListener('click', () => {
      navMenu.classList.remove('show');
      navToggle.setAttribute('aria-expanded', 'false');
      navToggle.setAttribute('aria-label', 'Buka navigasi');
    });
  });
