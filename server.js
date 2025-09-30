const express = require("express");
const bodyParser = require("body-parser");
const path = require("path");

const app = express();
const PORT = process.env.PORT || 3000;

// Middleware
app.use(bodyParser.urlencoded({ extended: true }));
app.use(bodyParser.json());

// Sajikan file statis (HTML, CSS, JS)
app.use(express.static(path.join(__dirname, "public")));

// Route untuk menangani form pendaftaran
app.post("/daftar", (req, res) => {
  const { nama, telp, email, program, pesan } = req.body;
  console.log("Data pendaftaran diterima:", req.body);

  // TODO: simpan ke database, kirim email, dsb.
  // contoh: kirim response sukses
  res.json({ success: true, message: "Pendaftaran berhasil diterima!" });
});

app.listen(PORT,'0.0.0.0', () => {
  console.log(`Server berjalan di http://localhost:${PORT}`);
});
