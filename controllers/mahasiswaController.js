const db = require('../models/db');

// GET semua mahasiswa
const getMahasiswa = (req, res) => {
    db.query("SELECT * FROM mahasiswa", (err, result) => {
        if (err) {
            console.error(err);
            return res.status(500).json({ message: "Error ambil data" });
        }
        res.json(result);
    });
};

// GET by ID
const getMahasiswaById = (req, res) => {
    const id = req.params.id;

    db.query("SELECT * FROM mahasiswa WHERE id = ?", [id], (err, result) => {
        if (err) return res.status(500).json({ message: "Error" });
        res.json(result);
    });
};

// POST tambah mahasiswa
const addMahasiswa = (req, res) => {
    const { nama, nim } = req.body;

    db.query("INSERT INTO mahasiswa (nama, nim) VALUES (?, ?)", [nama, nim],
        (err, result) => {
            if (err) return res.status(500).json({ message: "Gagal tambah" });
            res.json({ message: "Berhasil tambah" });
        }
    );
};

// UPDATE mahasiswa
const updateMahasiswa = (req, res) => {
    const id = req.params.id;
    const { nama, nim } = req.body;

    db.query(
        "UPDATE mahasiswa SET nama = ?, nim = ? WHERE id = ?",
        [nama, nim, id],
        (err, result) => {
            if (err) return res.status(500).json({ message: "Gagal update" });
            res.json({ message: "Berhasil update" });
        }
    );
};

// DELETE mahasiswa
const deleteMahasiswa = (req, res) => {
    const id = req.params.id;

    db.query("DELETE FROM mahasiswa WHERE id = ?", [id],
        (err, result) => {
            if (err) return res.status(500).json({ message: "Gagal hapus" });
            res.json({ message: "Berhasil hapus" });
        }
    );
};

module.exports = {
    getMahasiswa,
    getMahasiswaById,
    addMahasiswa,
    updateMahasiswa,
    deleteMahasiswa
};

