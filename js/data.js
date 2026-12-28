// Data teks efek typewriter
const typewriterWords = ['TKJ THREE', 'KELAS SOLID', '35 CREW SOLID'];

// Data Wali Kelas
const dataWalas = {
  no: 'WALI KELAS',
  nama: 'Bu Ratna Triansary, S.Kom',
  role: 'Wali Kelas TKJ THREE',
  ig: '@walas.tkj3',
  ttl: 'jombang, 9 April 1985',
  umur: '40 Tahun',
  alamat: 'jombang, Kabupaten jombang',
  foto: 'https://api.dicebear.com/11.x/notionists/svg?hairVariant=variant62&eyesVariant=variant04&eyebrowsVariant=variant08&glassesProbability=0&mouthVariant=variant22&noseVariant=variant05&clothesVariant=variant08&seed=yoxty2wc'
};

// Data 35 Anggota Kelas
const anggotaKelas = [
  { no: '01', nama: 'Afgan Franico', role: 'Anggota', ig: '@afgan.tkj3', ttl: 'Malang, 25 Juni 2009', umur: '17 Tahun', alamat: 'Turen, Kab. Malang', foto: 'https://api.dicebear.com/9.x/avataaars/svg?seed=Afgan' },
  { no: '02', nama: 'Alensa Anggi', role: 'Anggota', ig: '@alensa.anggi', ttl: 'Malang, 25 Juni 2009', umur: '17 Tahun', alamat: 'Tirtoyudo, Kab. Malang', foto: 'https://api.dicebear.com/9.x/avataaars/svg?seed=Alensa' },
  { no: '03', nama: 'Alvian Axxela Pratama', role: 'Anggota', ig: '@alvian.axxela', ttl: 'Malang, 10 Desember 2009', umur: '17 Tahun', alamat: 'Sumawe, Kab. Malang', foto: 'foto/3.jpeg' },
  { no: '04', nama: 'Anggun Riska Umami', role: 'Anggota', ig: '@anggun.riska', ttl: 'Malang, 28 Juli 2009', umur: '17 Tahun', alamat: 'Majang Tengah, Kab. Malang', foto: 'foto/4.jpeg' },
  { no: '05', nama: 'Aurel Amelia S', role: 'Anggota', ig: '@aurel.amelia', ttl: 'Malang, 06 April 2010', umur: '16 Tahun', alamat: 'Majang Tengah, Kab. Malang', foto: 'foto/5.jpeg' },
  { no: '06', nama: 'Bunga Putri Anjani', role: 'Bendahara 1', ig: '@bunga.putri', ttl: 'Malang, 28 Mei 2010', umur: '16 Tahun', alamat: 'Druju, Kab. Malang', foto: 'foto/6.jpeg' },
  { no: '07', nama: 'Deffin Aqsho Fi', role: 'Anggota', ig: '@deffin.aqsho', ttl: 'Malang, 01 Agustus 2008', umur: '17 Tahun', alamat: 'Gadungsari, Kab. Malang', foto: 'foto/7.jpeg' },
  { no: '08', nama: 'Defina Aulia N.P', role: 'Sekertaris 1', ig: '@defina.aulia', ttl: 'Malang, 13 Oktober 2009', umur: '17 Tahun', alamat: 'Wono Agung, Kab. Malang', foto: 'foto/8.jpeg' },
  { no: '09', nama: 'Evelyn Rivela M', role: 'Anggota', ig: '@evelyn.rivela', ttl: 'Malang, 09 Februari 2010', umur: '16 Tahun', alamat: 'Sumbersari, Kab. Malang', foto: 'foto/9.jpeg' },
  { no: '10', nama: 'Fathur Rozi', role: 'Anggota', ig: '@fathur.rozi', ttl: 'Malang, 23 November 2009', umur: '17 Tahun', alamat: 'Dampit, Kab. Malang', foto: 'foto/10.jpeg' },
  { no: '11', nama: 'Frandanita Shifa Aulia', role: 'Anggota', ig: '@frandanita.shifa', ttl: 'Malang, 01 Januari 2010', umur: '16 Tahun', alamat: 'Dampit, Kab. Malang', foto: 'foto/11.jpeg' },
  { no: '12', nama: 'Gizela Pradita', role: 'Anggota', ig: '@gizela.pradita', ttl: 'Malang, 21 April 2009', umur: '17 Tahun', alamat: 'Sumber Peteng, Kab. Malang', foto: 'foto/12.jpeg' },
  { no: '13', nama: 'Hafiz Zainul Akbar', role: 'Anggota', ig: '@hafiz.zainul', ttl: 'Malang, 11 Juli 2009', umur: '17 Tahun', alamat: 'Sumbersuko, Kab. Malang', foto: 'foto/13.jpeg' },
  { no: '14', nama: 'M. Wildan', role: 'Wakil Ketua', ig: '@m.wildan', ttl: 'Malang, 12 Januari 2010', umur: '16 Tahun', alamat: 'Dampit, Kab. Malang', foto: 'foto/14.jpg' },
  { no: '15', nama: 'Melfin Haikal', role: 'Anggota', ig: '@melfin.haikal', ttl: 'Malang, 17 Februari 2010', umur: '16 Tahun', alamat: 'Sumberayu, Kab. Malang', foto: 'foto/15.jpeg' },
  { no: '16', nama: 'Moch Denis Nur', role: 'Anggota', ig: '@moch.denis', ttl: 'Malang, 02 Februari 2008', umur: '17 Tahun', alamat: 'Dampit, Kab. Malang', foto: 'foto/16.jpeg' },
  { no: '17', nama: 'M. Cassanova', role: 'Anggota', ig: '@m.cassanova', ttl: 'Malang, 05 Maret 2009', umur: '17 Tahun', alamat: 'Taman Kuncaran, Kab. Malang', foto: 'foto/17.jpeg' },
  { no: '18', nama: 'M. Seril Rosdiono', role: 'Anggota', ig: '@m.seril', ttl: 'Malang, 25 Februari 2010', umur: '16 Tahun', alamat: 'Srimulyo, Kab. Malang', foto: 'foto/18.jpeg' },
  { no: '19', nama: 'Nadin Laura Andini', role: 'Anggota', ig: '@nadin.laura', ttl: 'Malang, 29 Mei 2009', umur: '17 Tahun', alamat: 'Srimulyo, Kab. Malang', foto: 'foto/19.jpeg' },
  { no: '20', nama: 'Nia Rosada', role: 'Anggota', ig: '@nia.rosada', ttl: 'Malang, 20 Desember 2009', umur: '17 Tahun', alamat: 'Lambangkuning, Kab. Malang', foto: 'https://api.dicebear.com/9.x/avataaars/svg?seed=Nia' },
  { no: '21', nama: 'Nisa Ulkarima', role: 'Anggota', ig: '@nisa.ulkarima', ttl: 'Malang, 11 Oktober 2009', umur: '17 Tahun', alamat: 'Dampit, Kab. Malang', foto: 'foto/21.jpeg' },
  { no: '22', nama: 'Putri Ayunda Asti', role: 'Bendahara', ig: '@putri.ayunda', ttl: 'Malang, 03 September 2010', umur: '16 Tahun', alamat: 'Baturetno, Kab. Malang', foto: 'foto/22.jpeg' },
  { no: '23', nama: 'Rani Rahmadhani', role: 'Anggota', ig: '@rani.rahmadhani', ttl: 'Malang, 19 September 2009', umur: '17 Tahun', alamat: 'Tirtoyudo, Kab. Malang', foto: 'foto/23.jpeg' },
  { no: '24', nama: 'Reihan Wahyu Aditya P', role: 'Anggota', ig: '@reihan.wahyu', ttl: 'Malang, 02 Maret 2009', umur: '17 Tahun', alamat: 'Bumirejo, Kab. Malang', foto: 'https://api.dicebear.com/9.x/avataaars/svg?seed=Reihan' },
  { no: '25', nama: 'Riska Nastiti', role: 'Anggota', ig: '@riska.nastiti', ttl: 'Malang, 02 Mei 2010', umur: '16 Tahun', alamat: 'Sanankerto, Kab. Malang', foto: 'foto/25.jpeg' },
  { no: '26', nama: 'Sebia Zar Afriasa', role: 'Anggota', ig: '@sebia.zar', ttl: 'Malang, 08 November 2009', umur: '17 Tahun', alamat: 'Ampelgading, Kab. Malang', foto: 'foto/26.jpeg' },
  { no: '27', nama: 'Septyan Bayu R', role: 'Anggota', ig: '@septyan.bayu', ttl: 'Malang, 05 September 2009', umur: '17 Tahun', alamat: 'Kedawung, Kab. Malang', foto: 'foto/27.jpeg' },
  { no: '28', nama: 'Sherin nadia afrilia', role: 'Anggota', ig: '@sherin.nadia', ttl: 'Malang, 07 April 2010', umur: '16 Tahun', alamat: 'Tirtoyudo, Kab. Malang', foto: 'https://api.dicebear.com/9.x/avataaars/svg?seed=Serin' },
  { no: '29', nama: 'Silfi Rizky Fadililllah', role: 'Anggota', ig: '@silfi.rizky', ttl: 'Malang, 30 Maret 2010', umur: '16 Tahun', alamat: 'Sentong, Kab. Malang', foto: 'foto/29.jpeg' },
  { no: '30', nama: 'Stevano Viananda', role: 'Ketua Kelas', ig: '@stevano.viananda', ttl: 'Malang, 16 Januari 2010', umur: '16 Tahun', alamat: 'Rembun, Kab. Malang', foto: 'foto/30.jpeg' },
  { no: '31', nama: 'Taufik Hidayat', role: 'Anggota', ig: '@taufik.hidayat', ttl: 'Malang, 29 April 2009', umur: '17 Tahun', alamat: 'Dampit, Kab. Malang', foto: 'foto/31.jpeg' },
  { no: '32', nama: 'Tria Safitri', role: 'Anggota', ig: '@tria.safitri', ttl: 'Malang, 09 OKktober 2009', umur: '17 Tahun', alamat: 'Tirtoyudo, Kab. Malang', foto: 'foto/32.jpeg' },
  { no: '33', nama: 'Wildan Pramada', role: 'Anggota', ig: '@wildan.pramada', ttl: 'Malang, 16 Juli 2009', umur: '17 Tahun', alamat: 'Ampelgading, Kab. Malang', foto: 'foto/33.jpeg' },
  { no: '34', nama: 'Yunita Kumala Wangi', role: 'Anggota', ig: '@yunita.kumala', ttl: 'Malang, 10 Juni 2010', umur: '16 Tahun', alamat: 'Tirtoyudo, Kab. Malang', foto: 'foto/34.jpeg' },
  { no: '35', nama: 'Zaskia Cecilia', role: 'Sekertaris 2', ig: '@zaskia.cecilia', ttl: 'Malang, 15 Januari 2010', umur: '16 Tahun', alamat: 'Klepu, Kab. Malang', foto: 'foto/35.jpeg' }
];