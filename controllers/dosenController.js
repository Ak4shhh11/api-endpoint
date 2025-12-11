const db = require('../models/db');

// GET semua dosen
const getDosen = (req, res) => {
    db.query("SELECT * FROM dosen", (err, result) => {
        if (err) return res.status(500).json({ message: "Error ambil data" });
        res.json(result);
    });
};

// POST tambah dosen
const createDosen = (req, res) => {
    const { nama, nip } = req.body;

    db.query(
        "INSERT INTO dosen (nama, nip) VALUES (?, ?)",
        [nama, nip],
        (err, result) => {
            if (err) return res.status(500).json({ message: "Gagal tambah" });
            res.json({ message: "Berhasil tambah" });
        }
    );
};

// UPDATE dosen
const updateDosen = (req, res) => {
    const id = req.params.id;
    const { nama, nip } = req.body;

    db.query(
        "UPDATE dosen SET nama = ?, nip = ? WHERE id = ?",
        [nama, nip, id],
        (err, result) => {
            if (err) return res.status(500).json({ message: "Gagal update" });
            res.json({ message: "Berhasil update" });
        }
    );
};

// DELETE dosen
const deleteDosen = (req, res) => {
    const id = req.params.id;

    db.query("DELETE FROM dosen WHERE id = ?", [id], (err, result) => {
        if (err) return res.status(500).json({ message: "Gagal hapus" });
        res.json({ message: "Berhasil hapus" });
    });
};

module.exports = {
    getDosen,
    createDosen,
    updateDosen,
    deleteDosen
};
