const app = Vue.createApp({
    data() {
        return {
            upbjjList: ["Jakarta", "Surabaya", "Makassar", "Padang", "Denpasar"],
            kategoriList: ["MK Wajib", "MK Pilihan", "Praktikum", "Problem-Based"],
            pengirimanList: [
                { kode: "REG", nama: "Reguler (3-5 hari)" },
                { kode: "EXP", nama: "Ekspres (1-2 hari)" }
            ],
            paket: [
                { kode: "PAKET-UT-001", nama: "PAKET IPS Dasar", isi: ["EKMA4116", "EKMA4115"], harga: 120000 },
                { kode: "PAKET-UT-002", nama: "PAKET IPA Dasar", isi: ["BIOL4201", "FISIP4001"], harga: 140000 }
            ],
            stok: [
                {
                    kode: "EKMA4116",
                    judul: "Pengantar Manajemen",
                    kategori: "MK Wajib",
                    upbjj: "Jakarta",
                    lokasiRak: "R1-A3",
                    harga: 65000,
                    qty: 28,
                    safety: 20,
                    catatanHTML: "<em>Edisi 2024, cetak ulang</em>"
                },
                {
                    kode: "EKMA4115",
                    judul: "Pengantar Akuntansi",
                    kategori: "MK Wajib",
                    upbjj: "Jakarta",
                    lokasiRak: "R1-A4",
                    harga: 60000,
                    qty: 7,
                    safety: 15,
                    catatanHTML: "<strong>Cover baru</strong>"
                },
                {
                    kode: "BIOL4201",
                    judul: "Biologi Umum (Praktikum)",
                    kategori: "Praktikum",
                    upbjj: "Surabaya",
                    lokasiRak: "R3-B2",
                    harga: 80000,
                    qty: 12,
                    safety: 10,
                    catatanHTML: "Butuh <u>pendingin</u> untuk kit basah"
                },
                {
                    kode: "FISIP4001",
                    judul: "Dasar-Dasar Sosiologi",
                    kategori: "MK Pilihan",
                    upbjj: "Makassar",
                    lokasiRak: "R2-C1",
                    harga: 55000,
                    qty: 2,
                    safety: 8,
                    catatanHTML: "Stok <i>menipis</i>, prioritaskan reorder"
                }
            ],
            // Simulasi status DO (opsional fitur Tracking DO)
            tracking: {
                "DO2025-0001": {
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
            showModal: false,
            isEdit: false,
            quill: null,
            form: {
                kode: '',
                judul: '',
                kategori: '',
                upbjj: '',
                lokasiRak: '',
                harga: '',
                qty: 0,
                safety: 0,
                catatanHTML: ''
            },
            filter: {
                upbjj: '',
                kategori: ''
            },
            sort: {
                field: 'judul',
                order: 'asc',
            },
            dataFitlerSort: [],
            isFilter: false,
        }
    },
    methods: {
        openModal() {
            this.showModal = true;
        },
        closeModal() {
            this.showModal = false;
            this.form = {
                kode: '',
                judul: '',
                kategori: '',
                upbjj: '',
                lokasiRak: '',
                harga: '',
                qty: 0,
                safety: 0,
                catatanHTML: ''
            }
        },
        saveData() {
            this.stok = [...this.stok, this.form];
            alert('Data berhasil ditambah!');
            this.closeModal();
            feather.replace();
        },
        editModal(item) {
            this.isEdit = true;
            this.openModal();
            this.form = { ...item };
            this.quill.root.innerHTML = item.catatanHTML;
        },
        editData() {
            const findDataBahanAjar = this.stok.find(item => item.kode === this.form.kode);
            if (!findDataBahanAjar) {
                alert('Data tidak ditemukan!');
                return;
            }
            Object.entries(this.form).map(([key, value]) => {
                findDataBahanAjar[key] = value;
            });
            alert('Data berhasil diubah!');
            this.isEdit = false;
            this.closeModal();
        },
        filterData() {
            this.isFilter = true;
            const filter = this.filter;
            const sort = this.sort;
            const data = this.stok;
            let tempArray = [];
            if (filter.upbjj || filter.kategori) {
                if (filter.upbjj && !filter.kategori) {
                    tempArray = data.filter(item => item.upbjj === filter.upbjj);
                }
                if (!filter.upbjj && filter.kategori) {
                    tempArray = data.filter(item => item.kategori === filter.kategori);
                }
                if (filter.upbjj && filter.kategori) {
                    tempArray = data.filter(item => item.kategori === filter.kategori && item.upbjj === filter.upbjj);
                }
            } else {
                tempArray = data;
            }
            if (sort.field && sort.order) {
                tempArray.sort((a, b) => {
                    if (sort.order === 'asc') {
                        return a[sort.field] - b[sort.field];
                    }
                    return b[sort.field] - a[sort.field];
                })
            }

            this.dataFitlerSort = tempArray;
        },
        resetFilterData() {
            this.isFilter = false;
            this.dataFitlerSort = [];
            this.filter = {
                upbjj: '',
                kategori: ''
            }
            this.sort = {
                field: 'judul',
                order: 'asc',
            }
        }
    },
    mounted() {
        this.quill = new Quill('#editor', {
            theme: 'snow',
        });

        this.quill.root.innerHTML = this.form.catatanHTML;

        this.quill.on('text-change', () => {
            this.form.catatanHTML = this.quill.root.innerHTML;
        });
    },
    watch: {
        "form.contentHTML": function (newValue) {
            if (this.quill.root.innerHTML !== newValue) {
                this.quill.root.innerHTML = newValue;
            }
        }
    }
});

app.mount('#app');