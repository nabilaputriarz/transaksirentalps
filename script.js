const consoles = [
  { name: "PS 2", price: 4000, img: "img/ps2.jpeg", stick: "1 Unit" },
  { name: "PS 3", price: 4000, img: "img/ps3.jpeg", stick: "1 Unit" },
  { name: "PS 4", price: 4000, img: "img/ps4.jpeg", stick: "1 Unit" },
  { name: "PS 5", price: 8000, img: "img/ps5.jpeg", stick: "1 Unit" },
];

const state = {
  ps: consoles[0],
  jam: "13:00",
  payment: "E-Wallet",
};

function login() {
  const username = document.getElementById("loginUsername").value.trim();
  const password = document.getElementById("loginPassword").value.trim();

  if (username === "") {
    alert("Username harus diisi!");
    return;
  }

  if (!["1", "2", "3", "4", "5"].includes(password)) {
    alert("Password harus angka 1 sampai 5!");
    return;
  }

  document.getElementById("nama").value = username;
  document.getElementById("bottomNav").style.display = "grid";
  showPage("homePage");
}

function formatRupiah(angka) {
  return new Intl.NumberFormat("id-ID", {
    style: "currency",
    currency: "IDR",
    minimumFractionDigits: 0,
  }).format(angka);
}

function showPage(id) {
  document.querySelectorAll(".page").forEach((p) => p.classList.remove("active"));
  document.getElementById(id).classList.add("active");

  if (id !== "loginPage") {
    document.getElementById("bottomNav").style.display = "grid";
  }

  document.querySelectorAll(".nav-item").forEach((b) => b.classList.remove("active"));

  const index = {
    homePage: 0,
    psPage: 1,
    schedulePage: 2,
    paymentPage: 3,
    ticketPage: 4,
  }[id];

  if (index !== undefined) {
    document.querySelectorAll(".nav-item")[index].classList.add("active");
  }

  window.scrollTo(0, 0);
}

function renderConsoles() {
  const grid = document.getElementById("psGrid");

  grid.innerHTML = consoles
    .map(
      (item) => `
    <div class="card">
      <div class="badge">${item.name}</div>
      <div class="console-img">
        <img src="${item.img}" alt="${item.name}">
      </div>

      <div class="info">
        💰 Harga / Jam<br>
        <b>${formatRupiah(item.price)}</b><br>
        ✅ Status <span class="available">Tersedia</span><br>
        🎮 Stik ${item.stick}
      </div>

      <button class="btn" onclick="selectPS('${item.name}')">Pilih ${item.name}</button>
    </div>
  `,
    )
    .join("");
}

function renderTimes() {
  const times = ["08:00", "09:00", "10:00", "11:00", "12:00", "13:00", "14:00", "15:00", "16:00", "17:00", "18:00", "19:00", "20:00", "21:00", "22:00", "23:00"];

  document.getElementById("timeGrid").innerHTML = times
    .map(
      (time) => `
    <button 
      type="button" 
      class="time-btn ${time === state.jam ? "selected" : ""}" 
      onclick="selectTime('${time}', this)">
      ${time}
    </button>
  `,
    )
    .join("");
}

function selectPS(name) {
  state.ps = consoles.find((item) => item.name === name);

  document.getElementById("selectedImg").src = state.ps.img;
  document.getElementById("selectedName").textContent = state.ps.name;
  document.getElementById("selectedPrice").textContent = formatRupiah(state.ps.price) + " / jam";

  showPage("schedulePage");
}

function selectTime(time, btn) {
  state.jam = time;

  document.querySelectorAll(".time-btn").forEach((b) => b.classList.remove("selected"));
  btn.classList.add("selected");
}

function getTotal() {
  const durasi = Number(document.getElementById("durasi").value || 1);
  return state.ps.price * durasi;
}

function updateTotal() {
  document.getElementById("sumTotal").textContent = formatRupiah(getTotal());
}

function goPayment() {
  const nama = document.getElementById("nama").value.trim();
  const tanggal = document.getElementById("tanggal").value;
  const durasi = document.getElementById("durasi").value;

  if (!nama || !tanggal) {
    alert("Nama dan tanggal rental harus diisi dulu ya!");
    return;
  }

  document.getElementById("sumNama").textContent = nama;
  document.getElementById("sumPs").textContent = state.ps.name;
  document.getElementById("sumTanggal").textContent = tanggal;
  document.getElementById("sumJam").textContent = state.jam;
  document.getElementById("sumDurasi").textContent = durasi + " Jam";
  document.getElementById("sumHarga").textContent = formatRupiah(state.ps.price);

  updateTotal();
  showPage("paymentPage");
}

function choosePayment(button, method) {
  state.payment = method;

  document.querySelectorAll(".payment-option").forEach((b) => b.classList.remove("selected"));
  button.classList.add("selected");

  const details = {
    "E-Wallet": "<strong>Detail Pembayaran</strong><br>Metode: E-Wallet<br>Nomor tujuan: 0812 3456 7890<br>Bayar sesuai total yang tertera.",

    "Transfer Bank": "<strong>Detail Pembayaran</strong><br>Metode: Transfer Bank<br>Virtual Account: 8808 1234 5678<br>Transfer sesuai total pembayaran.",

    "Kartu Kredit / Debit": "<strong>Detail Pembayaran</strong><br>Metode: Kartu Kredit / Debit<br>Pembayaran dilakukan di tempat saat datang.<br>Pastikan membawa kartu yang aktif.",
  };

  document.getElementById("paymentDetail").innerHTML = details[method];
}

function createTicket() {
  const nama = document.getElementById("nama").value.trim();
  const tanggal = document.getElementById("tanggal").value;
  const durasi = document.getElementById("durasi").value;
  const total = formatRupiah(getTotal());
  const code = "PJ-" + Date.now().toString().slice(-6);

  document.getElementById("ticketImg").src = state.ps.img;
  document.getElementById("ticketPs").textContent = state.ps.name;
  document.getElementById("ticketCode").textContent = "BOOKING CODE: " + code;
  document.getElementById("ticketNama").textContent = nama;
  document.getElementById("ticketTanggal").textContent = tanggal;
  document.getElementById("ticketJam").textContent = state.jam;
  document.getElementById("ticketDurasi").textContent = durasi + " Jam";
  document.getElementById("ticketPay").textContent = state.payment;
  document.getElementById("ticketTotal").textContent = total;

  const qrText = `PlayJoy Station
Kode: ${code}
Nama: ${nama}
PS: ${state.ps.name}
Tanggal: ${tanggal}
Jam: ${state.jam}
Durasi: ${durasi} Jam
Pembayaran: ${state.payment}
Total: ${total}`;

  document.getElementById("qrcode").innerHTML = "";

  new QRCode(document.getElementById("qrcode"), {
    text: qrText,
    width: 145,
    height: 145,
  });

  showPage("ticketPage");
}

function resetApp() {
  document.getElementById("nama").value = "";
  document.getElementById("tanggal").value = "";
  document.getElementById("durasi").value = "1";

  state.ps = consoles[0];
  state.jam = "13:00";
  state.payment = "E-Wallet";

  document.getElementById("selectedImg").src = state.ps.img;
  document.getElementById("selectedName").textContent = state.ps.name;
  document.getElementById("selectedPrice").textContent = formatRupiah(state.ps.price) + " / jam";

  renderTimes();
  showPage("homePage");
}

renderConsoles();
renderTimes();
