
const valorantData = {

    agents: [
        // ==================== DUELISTS ====================
        {
            id: "iso",
            name: "Iso",
            role: "duelist",
            roleName: "Duelist",
            origin: "Tiongkok",
            focus: "Entry & duel",
            baseHp: 100,
            image: "../assets/images/valorant/agents/duelist/iso.png",
            bio: `Iso adalah Agent VALORANT dengan role Duelist yang berasal dari Tiongkok. 
Ia merupakan pembunuh bayaran yang memanipulasi energi ambien menjadi perisai pelindung dan melesat ke medan tempur. 
Fokus utamanya adalah membuka ruang pertempuran, mengambil duel satu lawan satu, dan memicu pertempuran dengan keunggulan armor.`,
            gameplayRatings: {
                mobility: 3,
                utility: 4,
                control: 3,
                duel: 4
            },
            abilities: [
                {
                    type: "Basic",
                    name: "Contingency",
                    desc: "Bentuk dinding energi bergerak yang maju ke depan untuk menahan tembakan peluru musuh."
                },
                {
                    type: "Basic",
                    name: "Undercut",
                    desc: "Lempar molecular bolt yang menembus objek/dinding dan memberi efek Vulnerable pada lawan."
                },
                {
                    type: "Signature",
                    name: "Double Tap",
                    desc: "Aktifkan fokus untuk menghasilkan orb energi setelah menumbangkan lawan. Hancurkan orb untuk memperoleh perisai pelindung."
                },
                {
                    type: "Ultimate",
                    name: "Kill Contract",
                    desc: "Tantang lawan pertama yang terkena gelombang ke arena duel satu lawan satu interdimensional hingga salah satu tewas."
                }
            ]
        },
        {
            id: "jett",
            name: "Jett",
            role: "duelist",
            roleName: "Duelist",
            origin: "Korea Selatan",
            focus: "Mobilitas & Offense",
            baseHp: 100,
            image: "../assets/images/valorant/agents/duelist/jett.png",
            bio: `Berasal dari Korea Selatan, Jett memiliki gaya bertarung yang sangat lincah dan berorientasi pada pergerakan invasif.
Memanfaatkan keahlian kecepatannya yang tak tertandingi, ia mampu mengambil risiko tinggi di garis depan, melakukan flanking mendadak, serta meloloskan diri sebelum musuh sempat bereaksi.`,
            gameplayRatings: {
                mobility: 5,
                utility: 2,
                control: 2,
                duel: 5
            },
            abilities: [
                {
                    type: "Basic",
                    name: "Cloudburst",
                    desc: "Melempar proyektil yang mengembang menjadi awan asap tebal pembatas pandangan sementara."
                },
                {
                    type: "Basic",
                    name: "Updraft",
                    desc: "Mendorong tubuh melompat sangat tinggi ke udara secara instan untuk merebut ketinggian taktis."
                },
                {
                    type: "Signature",
                    name: "Tailwind",
                    desc: "Meluncur cepat (dash) searah pergerakan untuk menerobos lini pertahanan lawan atau kabur dari bahaya."
                },
                {
                    type: "Ultimate",
                    name: "Blade Storm",
                    desc: "Menyiapkan kumpulan pisau lempar mematikan berakurasi tinggi yang terisi ulang penuh saat membunuh lawan."
                }
            ]
        },
        {
            id: "phoenix",
            name: "Phoenix",
            role: "duelist",
            roleName: "Duelist",
            origin: "Inggris",
            focus: "Self-Heal & Flash",
            baseHp: 100,
            image: "../assets/images/valorant/agents/duelist/phoenix.png",
            bio: `Berasal dari Inggris, kekuatan Phoenix berpusat pada manipulasi api. 
Ia dapat memulihkan kesehatan fisiknya sendiri saat berdiri di tengah kobarannya, sembari melempar ledakan cahaya membelok yang membutakan musuh.`,
            gameplayRatings: {
                mobility: 3,
                utility: 3,
                control: 3,
                duel: 4
            },
            abilities: [
                {
                    type: "Basic",
                    name: "Blaze",
                    desc: "Membangun tembok api panjang yang memblokir pandangan, melukai musuh, dan memulihkan HP Phoenix."
                },
                {
                    type: "Basic",
                    name: "Curveball",
                    desc: "Melempar kilatan api membelok ke kiri atau kanan yang memicu efek flash membutakan musuh."
                },
                {
                    type: "Signature",
                    name: "Hot Hands",
                    desc: "Melempar bola api yang meledak di tanah, menciptakan zona membakar yang melukai lawan dan menyembuhkan Phoenix."
                },
                {
                    type: "Ultimate",
                    name: "Run It Back",
                    desc: "Menandai lokasi saat ini. Jika Phoenix gugur selama durasi aktif, ia terlahir kembali di titik penandaan."
                }
            ]
        },
        {
            id: "raze",
            name: "Raze",
            role: "duelist",
            roleName: "Duelist",
            origin: "Brasil",
            focus: "Eksplosif & Area Damage",
            baseHp: 100,
            image: "../assets/images/valorant/agents/duelist/raze.png",
            bio: `Berasal dari Brasil, Raze membawa kepribadian impulsif dan persenjataan peledak berat ke garis depan. 
Gaya bermainnya sangat eksplosif, efektif menghancurkan benteng pertahanan lawan, melontarkan diri di udara, serta membersihkan sudut sempit dari jarak aman.`,
            gameplayRatings: {
                mobility: 4,
                utility: 3,
                control: 3,
                duel: 5
            },
            abilities: [
                {
                    type: "Basic",
                    name: "Boom Bot",
                    desc: "Mengerahkan robot pemburu otomatis yang berjalan lurus, mengunci musuh di jalurnya, dan meledak saat mendekat."
                },
                {
                    type: "Basic",
                    name: "Blast Pack",
                    desc: "Melempar peledak tempel yang dapat diledakkan manual untuk melontarkan Raze melompat tinggi atau merusak lawan."
                },
                {
                    type: "Signature",
                    name: "Paint Shells",
                    desc: "Granat klaster berdaya ledak tinggi yang memicu ledakan sekunder beruntun di area sekitar."
                },
                {
                    type: "Ultimate",
                    name: "Showstopper",
                    desc: "Menembakkan roket masif berdaya rusak area sangat besar yang sanggup meratakan kelompok musuh sekaligus."
                }
            ]
        },
        {
            id: "reyna",
            name: "Reyna",
            role: "duelist",
            roleName: "Duelist",
            origin: "Meksiko",
            focus: "Solo Duel & Sustain",
            baseHp: 100,
            image: "../assets/images/valorant/agents/duelist/reyna.png",
            bio: `Agen asal Meksiko yang mendominasi pertarungan 1v1 dengan menyerap esensi kehidupan dari lawan yang berhasil ditumbangkannya. 
Reyna sangat bergantung pada performa kinerjanya sendiri; semakin banyak eliminasi yang ia dapatkan, semakin tak terhentikan kekuatannya.`,
            gameplayRatings: {
                mobility: 3,
                utility: 2,
                control: 1,
                duel: 5
            },
            abilities: [
                {
                    type: "Basic",
                    name: "Leer",
                    desc: "Melempar mata etherial menembus tembok yang mengaburkan penglihatan semua musuh yang memandangnya."
                },
                {
                    type: "Basic",
                    name: "Devour",
                    desc: "Menyerap soul orb dari musuh tewas untuk memulihkan HP secara drastis dalam waktu singkat."
                },
                {
                    type: "Signature",
                    name: "Dismiss",
                    desc: "Menyerap soul orb untuk memasuki wujud tak berwujud (intangible) dan kebal dari semua tembakan peluru."
                },
                {
                    type: "Ultimate",
                    name: "Empress",
                    desc: "Memasuki status berserk yang meningkatkan kecepatan tembak, reload, dan memperbarui durasi skill otomatis saat mengeliminasi lawan."
                }
            ]
        },
        {
            id: "yoru",
            name: "Yoru",
            role: "duelist",
            roleName: "Duelist",
            origin: "Jepang",
            focus: "Infiltrasi & Teleport",
            baseHp: 100,
            image: "../assets/images/valorant/agents/duelist/yoru.png",
            bio: `Penjelajah dimensi asal Jepang, Yoru menggunakan celah antar-dimensi untuk menyusup ke lini belakang musuh tanpa terdeteksi. 
Ia menggunakan manipulasi bayangan, teleportasi, dan kilatan cahaya untuk mengacaukan konsentrasi lawan.`,
            gameplayRatings: {
                mobility: 5,
                utility: 3,
                control: 2,
                duel: 4
            },
            abilities: [
                {
                    type: "Basic",
                    name: "Fakeout",
                    desc: "Mengerahkan bayangan klon diri yang berjalan lurus dan meledakkan efek flash jika ditembak musuh."
                },
                {
                    type: "Basic",
                    name: "Blindside",
                    desc: "Melempar bola dimensi yang memantul di dinding untuk membutakan penglihatan musuh."
                },
                {
                    type: "Signature",
                    name: "Gatecrash",
                    desc: "Mengerahkan suar dimensi bergerak untuk melakukan teleportasi cepat ke posisi sasaran."
                },
                {
                    type: "Ultimate",
                    name: "Dimensional Drift",
                    desc: "Memakai topeng khusus untuk masuk ke dimensi lain, menjadi tidak terlihat dan kebal dari segala serangan."
                }
            ]
        },
        {
            id: "neon",
            name: "Neon",
            role: "duelist",
            roleName: "Duelist",
            origin: "Filipina",
            focus: "Speed & Entry",
            baseHp: 100,
            image: "../assets/images/valorant/agents/duelist/neon.png",
            bio: `Agen muda asal Filipina yang bergerak dengan kecepatan bio-elektrik luar biasa. 
Neon menerobos lini depan lawan menggunakan keahlian berlari cepat, seluncuran tajam, serta tembakan petir bio-listrik mematikan.`,
            gameplayRatings: {
                mobility: 5,
                utility: 2,
                control: 2,
                duel: 4
            },
            abilities: [
                {
                    type: "Basic",
                    name: "Fast Lane",
                    desc: "Menembakkan dua garis dinding energi bio-listrik sejajar untuk menciptakan koridor terlindung."
                },
                {
                    type: "Basic",
                    name: "Relay Bolt",
                    desc: "Melempar pulsa listrik yang memantul dan memicu zona efek concuss (pusing) pada musuh."
                },
                {
                    type: "Signature",
                    name: "High Gear",
                    desc: "Memasuki mode lari cepat dan melakukan slide mekanis mendadak saat bertempur."
                },
                {
                    type: "Ultimate",
                    name: "Overdrive",
                    desc: "Melepaskan seluruh kekuatan bio-listrik menjadi pancaran sinar petir presisi tinggi di jarinya."
                }
            ]
        },

        // ==================== CONTROLLERS ====================
        {
            id: "omen",
            name: "Omen",
            role: "controller",
            roleName: "Controller",
            origin: "Tidak Diketahui",
            focus: "Vision Control & Teleport",
            baseHp: 100,
            image: "../assets/images/valorant/agents/agent controller/omen.png",
            bio: `Bayangan misterius tanpa asal-usul yang jelas. 
Omen berburu di balik kegelapan untuk mengacaukan penglihatan lawan, melempar bola asap bayangan jarak jauh, serta berpindah tempat secara siluman di medan tempur.`,
            gameplayRatings: {
                mobility: 3,
                utility: 5,
                control: 5,
                duel: 3
            },
            abilities: [
                {
                    type: "Basic",
                    name: "Shrouded Step",
                    desc: "Melakukan teleportasi jarak pendek ke lokasi sasaran setelah jeda singkat."
                },
                {
                    type: "Basic",
                    name: "Paranoia",
                    desc: "Menembakkan bayangan gelap menembus tembok yang merusak penglihatan dan pendengaran musuh."
                },
                {
                    type: "Signature",
                    name: "Dark Cover",
                    desc: "Melempar bola asap bayangan berongga yang dapat ditempatkan di mana saja dalam jangkauan."
                },
                {
                    type: "Ultimate",
                    name: "From the Shadows",
                    desc: "Teleportasi ke titik manapun di seluruh peta dalam wujud bayangan siluman."
                }
            ]
        },
        {
            id: "brimstone",
            name: "Brimstone",
            role: "controller",
            roleName: "Controller",
            origin: "Amerika Serikat",
            focus: "Smoke Executions & Support",
            baseHp: 100,
            image: "../assets/images/valorant/agents/agent controller/brimstone.png",
            bio: `Komandan veteran asal Amerika Serikat yang menyediakan bantuan taktis berpresisi tinggi. 
Melalui peta satelit di lengannya, Brimstone menutup jalur pandang musuh secara simultan dan membakar zona pertahanan lawan.`,
            gameplayRatings: {
                mobility: 1,
                utility: 4,
                control: 5,
                duel: 2
            },
            abilities: [
                {
                    type: "Basic",
                    name: "Stim Beacon",
                    desc: "Melempar suar peningkat kecepatan tembak dan pergerakan bagi rekan satu tim."
                },
                {
                    type: "Basic",
                    name: "Incendiary",
                    desc: "Menembakkan granat api yang menciptakan zona membakar mematikan di tanah."
                },
                {
                    type: "Signature",
                    name: "Sky Smoke",
                    desc: "Menjatuhkan hingga tiga awan asap taktis sekaligus secara presisi dari peta satelit."
                },
                {
                    type: "Ultimate",
                    name: "Orbital Strike",
                    desc: "Memanggil serangan laser satelit masif dari udara berdaya rusak beruntun sangat tinggi."
                }
            ]
        },
        {
            id: "viper",
            name: "Viper",
            role: "controller",
            roleName: "Controller",
            origin: "Amerika Serikat",
            focus: "Toxin Zone & Site Denial",
            baseHp: 100,
            image: "../assets/images/valorant/agents/agent controller/viper.png",
            bio: `Ahli kimia beracun asal Amerika Serikat yang mengendalikan medan pertempuran dengan bahan kimia mematikan. 
Viper mengisolasi target dan merusak HP musuh secara konstan menggunakan dinding racun dan awan asam.`,
            gameplayRatings: {
                mobility: 1,
                utility: 5,
                control: 5,
                duel: 3
            },
            abilities: [
                {
                    type: "Basic",
                    name: "Snake Bite",
                    desc: "Menembakkan tabung asam yang meledak menciptakan lantai beracun penyebab efek Vulnerable."
                },
                {
                    type: "Basic",
                    name: "Poison Cloud",
                    desc: "Melempar emitter yang melepaskan awan gas racun tebal berbiaya bahan bakar."
                },
                {
                    type: "Signature",
                    name: "Toxic Screen",
                    desc: "Menempatkan deretan emitter panjang untuk membangun dinding gas racun raksasa."
                },
                {
                    type: "Ultimate",
                    name: "Viper's Pit",
                    desc: "Menyemprotkan awan kimia racun masif di sekeliling Viper yang mengurangi HP maksimal musuh."
                }
            ]
        },
        {
            id: "astra",
            name: "Astra",
            role: "controller",
            roleName: "Controller",
            origin: "Ghana",
            focus: "Map Control & Global Utility",
            baseHp: 100,
            image: "../assets/images/valorant/agents/agent controller/astra.png",
            bio: `Agen astral asal Ghana yang mengendalikan energi kosmik untuk mengubah lanskap pertempuran. 
Astra memasuki wujud Astral Form untuk menempatkan bintang yang dapat diubah menjadi asap, ledakan gravitasi, atau gelombang stun.`,
            gameplayRatings: {
                mobility: 2,
                utility: 5,
                control: 5,
                duel: 2
            },
            abilities: [
                {
                    type: "Basic",
                    name: "Gravity Well",
                    desc: "Menarik musuh di sekitar bintang ke pusat gravitasi sebelum meledak dan memberi efek Vulnerable."
                },
                {
                    type: "Basic",
                    name: "Nova Pulse",
                    desc: "Memicu bintang untuk memancarkan ledakan gelombang pusing (concuss) di suatu area."
                },
                {
                    type: "Signature",
                    name: "Nebula / Dissipate",
                    desc: "Mengubah bintang menjadi awan asap kosmik tebal penutup jalur pandang."
                },
                {
                    type: "Ultimate",
                    name: "Astral Form / Cosmic Divide",
                    desc: "Membangun dinding suara kedap udara raksasa yang menahan tembakan peluru di seluruh peta."
                }
            ]
        },
        {
            id: "clove",
            name: "Clove",
            role: "controller",
            roleName: "Controller",
            origin: "Skotlandia",
            focus: "Aggressive Smoke & Self-Resurrect",
            baseHp: 100,
            image: "../assets/images/valorant/agents/agent controller/clove.png",
            bio: `Pengacau taktis asal Skotlandia yang bermain di garis batas kehidupan dan kematian. 
Clove dapat mengerahkan awan asap bahkan setelah ia gugur, serta bangkit kembali dari kematian untuk melanjutkan pertempuran.`,
            gameplayRatings: {
                mobility: 3,
                utility: 4,
                control: 4,
                duel: 4
            },
            abilities: [
                {
                    type: "Basic",
                    name: "Pick-Me-Up",
                    desc: "Menyerap esensi musuh yang tewas untuk mendapatkan peningkatan kecepatan dan HP sementara."
                },
                {
                    type: "Basic",
                    name: "Meddle",
                    desc: "Melempar fragmen esensi keabadian yang meledak dan memberi efek Decay (penurunan HP) pada musuh."
                },
                {
                    type: "Signature",
                    name: "Ruse",
                    desc: "Menjatuhkan awan asap dari pandangan taktis peta, yang tetap bisa digunakan meski Clove sudah tewas."
                },
                {
                    type: "Ultimate",
                    name: "Not Yet Dead",
                    desc: "Bangkit kembali dari kematian setelah gugur, dan harus mendapatkan eliminasi atau assist dalam durasi singkat."
                }
            ]
        },

        // ==================== INITIATORS ====================
        {
            id: "sova",
            name: "Sova",
            role: "initiator",
            roleName: "Initiator",
            origin: "Rusia",
            focus: "Recon & Information",
            baseHp: 100,
            image: "../assets/images/valorant/agents/intiator/sova.png",
            bio: `Pemanah taktis ulung asal Rusia yang melacak keberadaan musuh dengan presisi dingin. 
Sova menggunakan panah pengintai sonar, drone udara, serta panah kejut listrik untuk membuka informasi lokasi musuh bagi timnya.`,
            gameplayRatings: {
                mobility: 2,
                utility: 5,
                control: 4,
                duel: 2
            },
            abilities: [
                {
                    type: "Basic",
                    name: "Owl Drone",
                    desc: "Mengerahkan drone terbang yang dikendalikan manual untuk menembakkan dart pelacak posisi musuh."
                },
                {
                    type: "Basic",
                    name: "Shock Bolt",
                    desc: "Menembakkan panah peledak listrik yang melepaskan pulsa damage saat menghantam permukaan."
                },
                {
                    type: "Signature",
                    name: "Recon Bolt",
                    desc: "Panah pengintai sonar yang memindai dan menyingkap lokasi musuh di jangkauan pandangnya."
                },
                {
                    type: "Ultimate",
                    name: "Hunter's Fury",
                    desc: "Menembakkan tiga pancaran energi jarak jauh yang menembus tembok di seluruh peta."
                }
            ]
        },
        {
            id: "breach",
            name: "Breach",
            role: "initiator",
            roleName: "Initiator",
            origin: "Swedia",
            focus: "Concussion & Site Breach",
            baseHp: 100,
            image: "../assets/images/valorant/agents/intiator/breach.png",
            bio: `Manusia bionik asal Swedia yang menggunakan tembakan seismik kuat untuk membuka jalan bagi timnya. 
Serangan gempa Breach menembus objek solid untuk menghentikan pergerakan, memusingkan, dan membutakan musuh.`,
            gameplayRatings: {
                mobility: 2,
                utility: 5,
                control: 4,
                duel: 3
            },
            abilities: [
                {
                    type: "Basic",
                    name: "Aftershock",
                    desc: "Menembakkan ledakan destruktif menembus dinding yang memberikan damage masif."
                },
                {
                    type: "Basic",
                    name: "Flashpoint",
                    desc: "Menembakkan ledakan cahaya menembus tembok untuk membutakan musuh di sisi lain."
                },
                {
                    type: "Signature",
                    name: "Fault Line",
                    desc: "Memicu ledakan seismik lurus yang membuat semua musuh di jalurnya terkena efek concuss."
                },
                {
                    type: "Ultimate",
                    name: "Rolling Thunder",
                    desc: "Mengirim gelombang gempa bertingkat masif yang melontarkan dan memusingkan musuh."
                }
            ]
        },
        {
            id: "fade",
            name: "Fade",
            role: "initiator",
            roleName: "Initiator",
            origin: "Turki",
            focus: "Fear Tracking & Recon",
            baseHp: 100,
            image: "../assets/images/valorant/agents/intiator/fade.png",
            bio: `Pemburu bayangan asal Turki yang mengendalikan kekuatan mimpi buruk untuk menyingkap rahasia lawan. 
Fade melacak keberadaan musuh, mengunci posisi mereka, dan melepaskan ketakutan teror ke dalam pikiran lawan.`,
            gameplayRatings: {
                mobility: 2,
                utility: 5,
                control: 4,
                duel: 3
            },
            abilities: [
                {
                    type: "Basic",
                    name: "Prowler",
                    desc: "Mengerahkan makhluk bayangan yang mengunci musuh atau Jejak Ketakutan untuk membutakan lawan."
                },
                {
                    type: "Basic",
                    name: "Seize",
                    desc: "Melempar orb ketakutan yang mengikat musuh di area ledakan, memberi kerusakan Decay dan efek tuli."
                },
                {
                    type: "Signature",
                    name: "Haunt",
                    desc: "Melempar watcher bayangan yang menyingkap posisi musuh serta menciptakan Jejak Ketakutan."
                },
                {
                    type: "Ultimate",
                    name: "Nightfall",
                    desc: "Melepaskan gelombang energi mimpi buruk menembus dinding yang mengikat, merusak HP, dan menulikan musuh."
                }
            ]
        },
        {
            id: "gekko",
            name: "Gekko",
            role: "initiator",
            roleName: "Initiator",
            origin: "Amerika Serikat",
            focus: "Creature Utility & Spike",
            baseHp: 100,
            image: "../assets/images/valorant/agents/intiator/gekko.png",
            bio: `Pemuda asal Los Angeles yang bertarung bersama empat makhluk peliharaan kreasinya. 
Gekko menggunakan tim makhluknya untuk memicu blinding, menggeledah sudut, bahkan memasang atau menjinakkan Spike.`,
            gameplayRatings: {
                mobility: 3,
                utility: 5,
                control: 3,
                duel: 3
            },
            abilities: [
                {
                    type: "Basic",
                    name: "Mosh Pit",
                    desc: "Melempar Mosh seperti granat yang menduplikasi diri dan meledak di area luas."
                },
                {
                    type: "Basic",
                    name: "Wingman",
                    desc: "Mengerahkan Wingman untuk mencari musuh atau dikirim memasang/menjinakkan Spike secara otomatis."
                },
                {
                    type: "Signature",
                    name: "Dizzy",
                    desc: "Melontarkan Dizzy ke udara untuk menembakkan plasma membutakan ke arah penglihatan musuh."
                },
                {
                    type: "Ultimate",
                    name: "Thrash",
                    desc: "Mengendalikan Thrash untuk menerjang ke depan dan menahan gerakan musuh di area ledakan."
                }
            ]
        },

        // ==================== SENTINELS ====================
        {
            id: "sage",
            name: "Sage",
            role: "sentinel",
            roleName: "Sentinel",
            origin: "Tiongkok",
            focus: "Healing & Wall Defense",
            baseHp: 100,
            image: "../assets/images/valorant/agents/sentinels/sage.png",
            bio: `Berasal dari Tiongkok, Sage memberikan perlindungan dan pemulihan kesehatan bagi timnya. 
Ia mampu membangun dinding kristal kokoh untuk menutup jalan musuh serta membangkitkan rekan tim yang gugur.`,
            gameplayRatings: {
                mobility: 1,
                utility: 5,
                control: 4,
                duel: 2
            },
            abilities: [
                {
                    type: "Basic",
                    name: "Barrier Orb",
                    desc: "Membangun benteng dinding kristal kokoh yang menghalangi pergerakan dan pandangan musuh."
                },
                {
                    type: "Basic",
                    name: "Slow Orb",
                    desc: "Melempar orb yang meledak menciptakan lantai licin untuk memperlambat langkah musuh."
                },
                {
                    type: "Signature",
                    name: "Healing Orb",
                    desc: "Memulihkan HP diri sendiri atau rekan satu tim hingga penuh dalam beberapa detik."
                },
                {
                    type: "Ultimate",
                    name: "Resurrection",
                    desc: "Membangkitkan kembali rekan satu tim yang telah gugur dengan HP terisi penuh."
                }
            ]
        },
        {
            id: "cypher",
            name: "Cypher",
            role: "sentinel",
            roleName: "Sentinel",
            origin: "Maroko",
            focus: "Surveillance & Trap Setup",
            baseHp: 100,
            image: "../assets/images/valorant/agents/sentinels/cypher.png",
            bio: `Jaringan mata-mata satu orang asal Maroko yang mengawasi setiap pergerakan musuh. 
Cypher memasang perangkap jebakan, kamera tersembunyi, dan kurung penutup jalur untuk mengunci pergerakan lawan.`,
            gameplayRatings: {
                mobility: 1,
                utility: 5,
                control: 5,
                duel: 2
            },
            abilities: [
                {
                    type: "Basic",
                    name: "Trapwire",
                    desc: "Memasang kabel jebakan tersembunyi yang mengikat, menyingkap, dan memusingkan musuh yang menerobos."
                },
                {
                    type: "Basic",
                    name: "Cyber Cage",
                    desc: "Melempar kurungan siber yang dapat diaktifkan untuk memblokir pandangan dan memicu suara peringatan."
                },
                {
                    type: "Signature",
                    name: "Spycam",
                    desc: "Memasang kamera tersembunyi yang dapat dikendalikan manual untuk menembakkan dart pelacak posisi."
                },
                {
                    type: "Ultimate",
                    name: "Neural Theft",
                    desc: "Menggunakan mayat musuh untuk menyingkap posisi seluruh anggota tim lawan yang masih hidup."
                }
            ]
        },
        {
            id: "killjoy",
            name: "Killjoy",
            role: "sentinel",
            roleName: "Sentinel",
            origin: "Jerman",
            focus: "Area Lockdown & Turret Defense",
            baseHp: 100,
            image: "../assets/images/valorant/agents/sentinels/killjoy.png",
            bio: `Jenius teknologi asal Jerman yang mengamankan area pertempuran dengan perangkat penemuannya. 
Killjoy mengendalikan pertahanan zona menggunakan turret otomatis, bot alarm tersembunyi, dan granat nanobotanik.`,
            gameplayRatings: {
                mobility: 1,
                utility: 5,
                control: 5,
                duel: 2
            },
            abilities: [
                {
                    type: "Basic",
                    name: "Nanoswarm",
                    desc: "Melempar granat tersembunyi yang melepaskan kawanan nanobot merusak HP musuh saat diaktifkan."
                },
                {
                    type: "Basic",
                    name: "Alarmbot",
                    desc: "Mengerahkan bot pintar tersembunyi yang mengejar musuh dan memberi efek Vulnerable."
                },
                {
                    type: "Signature",
                    name: "Turret",
                    desc: "Memasang menara tembak otomatis 180 derajat yang menembaki musuh di jangkauan pandangnya."
                },
                {
                    type: "Ultimate",
                    name: "Lockdown",
                    desc: "Menempatkan perangkat lockdown raksasa yang menahan (detain) seluruh musuh di radius luas setelah jeda."
                }
            ]
        },
        {
            id: "deadlock",
            name: "Deadlock",
            role: "sentinel",
            roleName: "Sentinel",
            origin: "Norwegia",
            focus: "Stasis Barrier & Trap Defense",
            baseHp: 100,
            image: "../assets/images/valorant/agents/sentinels/deadlock.png",
            bio: `Agen operatif asal Norwegia yang menggunakan teknologi kawat stasis canggih untuk menghentikan laju musuh. 
Deadlock mengunci perimeter pertempuran dan melumpuhkan penyerang paling berani sekalipun.`,
            gameplayRatings: {
                mobility: 1,
                utility: 4,
                control: 5,
                duel: 3
            },
            abilities: [
                {
                    type: "Basic",
                    name: "GravNet",
                    desc: "Melempar granat yang memaksa musuh di area ledakan untuk merundung (crouch) dan bergerak lambat."
                },
                {
                    type: "Basic",
                    name: "Sonic Sensor",
                    desc: "Memasang sensor yang memindai suara langkah atau tembakan musuh untuk memicu ledakan concuss."
                },
                {
                    type: "Signature",
                    name: "Barrier Mesh",
                    desc: "Melempar disc yang memancarkan 4 dinding penghalang kawat yang menahan pergerakan fisik."
                },
                {
                    type: "Ultimate",
                    name: "Annihilation",
                    desc: "Menembakkan pulsa kawat nanobotanik yang menangkap musuh pertama dan menariknya ke jalur kepunahan."
                }
            ]
        }
    ],

       weapons: [
        {
            id: "vandal",
            name: "Vandal",
            type: "Rifle",
            cost: "2,900 Creds",
            fireRate: "9.75 shots/sec",
            image: "../assets/images/valorant/weapons/vandal.png",
            desc: "Senapan serbu utama berdaya tembak tinggi. Memberikan damage headshot mematikan 1-hit kill di segala jarak."
        },
        {
            id: "phantom",
            name: "Phantom",
            type: "Rifle",
            cost: "2,900 Creds",
            fireRate: "11 shots/sec",
            image: "../assets/images/valorant/weapons/phantom.png",
            desc: "Senapan serbu berperedam suara dengan kontrol recoil halus dan rate of fire lebih cepat dibanding Vandal."
        },
        {
            id: "operator",
            name: "Operator",
            type: "Sniper",
            cost: "4,700 Creds",
            fireRate: "0.6 shots/sec",
            image: "../assets/images/valorant/weapons/operator.png",
            desc: "Sniper berdaya rusak tertinggi. Melumpuhkan sebagian besar target dalam satu tembakan ke badan atau kepala."
        },
        {
            id: "sheriff",
            name: "Sheriff",
            type: "Sidearm",
            cost: "800 Creds",
            fireRate: "4 shots/sec",
            image: "../assets/images/valorant/weapons/sherif.png",
            desc: "Pistol revolper berkaliber berat. Mampu memberikan headshot 1-hit kill pada jarak dekat hingga menengah."
        },
        {
            id: "spectre",
            name: "Spectre",
            type: "SMG",
            cost: "1,600 Creds",
            fireRate: "13.33 shots/sec",
            image: "../assets/images/valorant/weapons/spectre.png",
            desc: "Submachine gun berperedam suara yang sangat efektif untuk pertempuran jarak dekat dan pergerakan lincah."
        }
    ],

    maps: [
        {
            id: "ascent",
            name: "Ascent",
            location: "San Marco, Venesia, Italia",
            image: "../assets/images/valorant/map/ascent.png",
            desc: "Peta berlatar belakang pulau melayang di atas kota Venesia dengan dua site utama yang dilengkapi pintu besi mekanis."
        },
        {
            id: "bind",
            name: "Bind",
            location: "Rabat, Maroko",
            image: "../assets/images/valorant/map/bind.png",
            desc: "Peta tanpa jalur tengah (mid) yang mengandalkan dua portal teleportasi satu arah untuk pergerakan cepat antar site."
        },
        {
            id: "haven",
            name: "Haven",
            location: "Thimphu, Bhutan",
            image: "../assets/images/valorant/map/haven.png",
            desc: "Peta unik dengan tiga area penanaman Spike (Site A, B, C) yang menuntut komunikasi dan koordinasi rotasi ketat."
        },
        {
            id: "split",
            name: "Split",
            location: "Tokyo, Jepang",
            image: "../assets/images/valorant/map/split.png",
            desc: "Peta perkotaan modern yang menonjolkan elevasi vertikal tinggi dan penggunaan tali zip-line untuk perebutan posisi."
        },
        {
            id: "lotus",
            name: "Lotus",
            location: "Ghats Barat, India",
            image: "../assets/images/valorant/map/lotus.png",
            desc: "Peta kuno dengan 3 site utama yang dilengkapi pintu putar mekanis dan dinding batu yang dapat dihancurkan."
        }
    ]
};