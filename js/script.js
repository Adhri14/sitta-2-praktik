const greating = document.getElementById('greating');
const email = document.getElementById('email');
const password = document.getElementById('password');
const errorMessage = document.querySelector('.alert');
const errorEmail = document.getElementById('errorEmail');
const errorPassword = document.getElementById('errorPassword');
const modal = document.querySelector('.modal-overlay');
const tableStock = document.getElementById('table-body');
const trackingCard = document.querySelector('.tracking-card');
const search = document.getElementById('search');

let data = dataBahanAjar;

// form modal
const kode_barang = document.getElementById('kode_barang');
const nama_barang = document.getElementById('nama_barang');
const kode_lokasi = document.getElementById('kode_lokasi');
const jenis_barang = document.getElementById('jenis_barang');
const edisi = document.getElementById('edisi');
const stok = document.getElementById('stok');

function handleLogin() {
    errorEmail.innerText = '';
    errorEmail.style.display = 'none';
    errorPassword.innerText = '';
    errorPassword.style.display = 'none';
    if (!email.value && !password.value) {
        errorEmail.innerText = 'Email harus diisi';
        errorEmail.style.display = 'block';
        errorPassword.innerText = 'Password harus diisi';
        errorPassword.style.display = 'block';
        return;
    }
    if (!email.value && password.value) {
        errorEmail.innerText = 'Email harus diisi';
        errorEmail.style.display = 'block';
        return;
    }

    if (email.value && !password.value) {
        errorPassword.innerText = 'Password harus diisi';
        errorPassword.style.display = 'block';
        return;
    }

    const user = dataPengguna.find(item => item.email === email.value && item.password === password.value);
    if (!user) {
        // errorMessage.innerHTML = `<h5>Gagal</h5><span>User tidak valid!</span>`;
        const childH5 = document.createElement('h5');
        childH5.textContent = 'Gagal';
        const spanMesssage = document.createElement('span');
        spanMesssage.textContent = 'User tidak valid!';
        errorMessage.append(childH5, spanMesssage);
        errorMessage.style.display = 'block';
        setTimeout(() => {
            errorMessage.removeChild(childH5);
            errorMessage.removeChild(spanMesssage);
            errorMessage.style.display = 'none';
        }, 3000);
        return;
    }
    localStorage.setItem('user', JSON.stringify(user));
    window.location.href = 'dashboard.html';
}

function handleInputEmail(event) {
    errorEmail.innerText = '';
    errorEmail.style.display = 'none';
}

function handleInputPassword(event) {
    errorPassword.innerText = '';
    errorPassword.style.display = 'none';
}

const host = window.location.href;

// if (host === window.location.origin) {
//     console.log('cek data');
//     email.addEventListener('input', handleInputEmail);
//     password.addEventListener('input', handleInputPassword);
// }

// console.log('cek host : ', host);

function getDataUser() {
    const data = localStorage.getItem('user');
    if (data) {
        const user = JSON.parse(data);
        greating.innerText = `Selamat Datang ${user.nama} (${user.role})`;
    } else {
        logout();
    }
}

function logout() {
    localStorage.removeItem('user');
    window.location.href = window.location.origin;
}

function openModal() {
    modal.style.display = 'flex';
}

function closeModal() {
    modal.style.display = 'none';
}

function saveData() {
    if (!kode_barang.value ||
        !nama_barang.value ||
        !kode_lokasi.value ||
        !jenis_barang.value ||
        !edisi.value ||
        !stok.value
    ) {
        errorMessage.innerText = 'Semua form wajib diisi!';
        return;
    }
    const payload = {
        kodeLokasi: kode_lokasi.value,
        kodeBarang: kode_barang.value,
        namaBarang: nama_barang.value,
        jenisBarang: jenis_barang.value,
        edisi: edisi.value,
        stok: stok.value,
        cover: "assets/pengantar_komunikasi.jpg",
    };
    data = [payload, ...data];
    tableStock.innerHTML = data.map(item => `<tr>
                                    <td>
                                        <img src="${item.cover}" alt="${item.namaBarang}">
                                    </td>
                                    <td>${item.kodeBarang}</td>
                                    <td>${item.namaBarang}</td>
                                    <td>${item.kodeLokasi}</td>
                                    <td>${item.jenisBarang}</td>
                                    <td>${item.edisi}</td>
                                    <td>${item.stok}</td>
                                </tr>`).join('');
    // successMessage = `Data ${this.nama} berhasil di buat!`;

    closeModal();
    resetForm();
}

function resetForm() {
    kode_lokasi.value = '';
    kode_barang.value = '';
    nama_barang.value = '';
    jenis_barang.value = '';
    edisi.value = '';
    stok.value = '';
}

function searchTrackingData() {
    const track = dataTracking[search.value];
    if (track) {
        trackingCard.style.display = 'block';
        let html = '';
        html += `<div class="tracking-header">
                            <h3>Nomor DO: ${track.nomorDO}</h3>
                            <span class="status">${track.status}</span>
                        </div>
                        <div class="tracking-info">
                            <div class="info-item">
                                <i data-feather="user"></i>
                                <span>${track.nama}</span>
                            </div>
                            <div class="info-item">
                                <i data-feather="truck"></i>
                                <span>${track.ekspedisi}</span>
                            </div>
                            <div class="info-item">
                                <i data-feather="calendar"></i>
                                <span>${track.tanggalKirim}</span>
                            </div>
                            <div class="info-item">
                                <i data-feather="package"></i>
                                <span>${track.paket}</span>
                            </div>
                            <div class="info-item">
                                <i data-feather="credit-card"></i>
                                <span>${track.total}</span>
                            </div>
                        </div><div class="timeline">`

        html += track.perjalanan.map(item => `<div class="timeline-item">
                                <div class="timeline-dot"></div>
                                <div class="timeline-content">
                                    <span class="time">${item.waktu}</span>
                                    <p class="desc">${item.keterangan}</p>
                                </div>
                            </div>
                    `).join('');
        html += '</div>';
        trackingCard.innerHTML = html;
    } else {
        errorMessage.innerHTML = `<h5>Gagal</h5>
        <span>Data tidak ditemukan!</span>`;
    }
    feather.replace();
}

const origin = window.location.origin;
const urlIncludes = [`${origin}/dashboard.html`, `${origin}/stok.html`, `${origin}/tracking.html`];

document.addEventListener('DOMContentLoaded', function () {
    if (urlIncludes.includes(host)) {
        getDataUser();
    }
    if (host === `${window.location.origin}/stok.html`) {
        tableStock.innerHTML = data.map(item => `<tr>
                                    <td>
                                        <img src="${item.cover}" alt="${item.namaBarang}">
                                    </td>
                                    <td>${item.kodeBarang}</td>
                                    <td>${item.namaBarang}</td>
                                    <td>${item.kodeLokasi}</td>
                                    <td>${item.jenisBarang}</td>
                                    <td>${item.edisi}</td>
                                    <td>${item.stok}</td>
                                </tr>`).join('');
    }
    feather.replace();
});