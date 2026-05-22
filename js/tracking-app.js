const app = Vue.createApp({
    // 055871937
    data() {
        return {
            pengirimanList: [
                { kode: "REG", nama: "Reguler (3-5 hari)" },
                { kode: "EXP", nama: "Ekspres (1-2 hari)" }
            ],
            paket: [
                { kode: "PAKET-UT-001", nama: "PAKET IPS Dasar", isi: ["EKMA4116", "EKMA4115"], harga: 120000 },
                { kode: "PAKET-UT-002", nama: "PAKET IPA Dasar", isi: ["BIOL4201", "FISIP4001"], harga: 140000 }
            ],
            // Simulasi status DO (opsional fitur Tracking DO)
            tracking: {
                "DO2025-0001": {
                    nomorDO: 'DO2025-0001',
                    nim: "123456789",
                    nama: "Rina Wulandari",
                    status: "Dalam Perjalanan",
                    ekspedisi: "JNE",
                    tanggalKirim: "2025-08-25",
                    paket: "PAKET-UT-001",
                    total: 120000,
                    perjalanan: [
                        { waktu: "2025-08-25 10:12:20", keterangan: "Penerimaan di Loket: TANGSEL" },
                        { waktu: "2025-08-25 14:07:56", keterangan: "Tiba di Hub: JAKSEL" },
                        { waktu: "2025-08-26 08:44:01", keterangan: "Diteruskan ke Kantor Tujuan" }
                    ]
                }
            },
            showTracking: false,
            track: null,
            kode: '',
            form: {
                nim: "",
                nama: "",
                status: "Dalam Perjalanan",
                ekspedisi: "",
                tanggalKirim: '',
                // tanggalKirim: new Date().toISOString().split('T')[0],
                paket: "",
                total: 0,
                bahanAjar: '',
                perjalanan: [
                    { waktu: "2025-08-25 10:12:20", keterangan: "Penerimaan di Loket: TANGSEL" },
                ]
            },
            showModal: false,
            showBahanAjar: false,
            bahanAjar: [],
            year: new Date().getFullYear()
        }
    },
    methods: {
        searchTracking() {
            console.log('cek tracking dengan nomor DO:', this.kode);
            console.log('cek tracking dengan nomor DO:', this.tracking[this.kode.trim()]);
            const doNumber = this.kode.trim();
            if (doNumber && this.tracking[doNumber]) {
                this.track = this.tracking[doNumber];
                this.showTracking = true;
                console.log('Tracking ditemukan:', this.track);
                setTimeout(() => {
                    feather.replace();
                }, 500);
            } else {
                alert("Nomor DO tidak ditemukan. Pastikan nomor DO benar.");
                this.showTracking = false;
                this.track = null;
            }
        },
        getBahanAjar(item) {
            console.log('Mendapatkan bahan ajar untuk paket:', item);
            // Simulasi data bahan ajar berdasarkan paket
            const findPaket = this.paket.find(data => data.kode === item);
            if (findPaket) {
                this.bahanAjar = findPaket.isi;
                this.showBahanAjar = true;
            } else {
                this.bahanAjar = [];
                this.showBahanAjar = false;
            }
        },
        sequenceNumberDO() {
            const lastDO = Object.keys(this.tracking).reverse()[0];
            const lastYear = lastDO ? parseInt(lastDO.split('-')[0].substring(2)) : null;
            console.log('Last DO:', lastDO, 'Last Year:', lastYear, 'Current Year:', this.year);
            if (lastYear !== this.year) {
                return `DO${this.year}-0001`;
            }
            const lastNumber = lastDO ? parseInt(lastDO.split('-')[1]) : 0;
            return `DO${this.year}-${(lastNumber + 1).toString().padStart(4, '0')}`;
        },
        saveData() {
            const newDO = this.sequenceNumberDO();
            // this.tracking[newDO] = { ...this.form, nomorDO: newDO };
            const findPaket = this.paket.find(data => data.kode === this.form.paket);
            if (findPaket) {
                this.form.total = findPaket.harga;
            } else {
                this.form.total = 0;
            }
            this.tracking[newDO] = {
                nomorDO: newDO,
                nim: this.form.nim,
                nama: this.form.nama,
                status: this.form.status,
                ekspedisi: this.form.ekspedisi,
                tanggalKirim: this.form.tanggalKirim.split('T').join(' '),
                paket: this.form.paket,
                total: this.form.total,
                bahanAjar: this.form.bahanAjar,
                perjalanan: [
                    { waktu: new Date().toISOString().split('T').join(' '), keterangan: "Penerimaan di Loket: TANGSEL" },
                ]
            }
            console.log('Data form yang disimpan:', this.tracking);
            console.log('Data yang akan disimpan:', this.tracking[newDO]);
            alert(`Data berhasil disimpan dengan nomor DO: ${newDO}`);
            this.closeModal();
        },
        openModal() {
            this.showModal = true;
        },
        closeModal() {
            this.showModal = false;
            this.form = {
                nim: "",
                nama: "",
                status: "Dalam Perjalanan",
                ekspedisi: "",
                tanggalKirim: '',
                // tanggalKirim: new Date().toISOString().split('T')[0],
                paket: "",
                total: 0,
                bahanAjar: '',
                perjalanan: [
                    { waktu: "2025-08-25 10:12:20", keterangan: "Penerimaan di Loket: TANGSEL" },
                ]
            };
        }
    }
});

app.mount('#app');