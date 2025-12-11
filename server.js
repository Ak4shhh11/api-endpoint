const express = require('express');
const app = express();
app.use(express.json());

const mahasiswa = require('./controllers/mahasiswaController');
const dosen = require('./controllers/dosenController');

// Mahasiswa
app.get('/mahasiswa', mahasiswa.getMahasiswa);
app.get('/mahasiswa/:id', mahasiswa.getMahasiswaById);
app.post('/mahasiswa', mahasiswa.addMahasiswa);
app.put('/mahasiswa/:id', mahasiswa.updateMahasiswa);
app.delete('/mahasiswa/:id', mahasiswa.deleteMahasiswa);

// Dosen
app.get('/dosen', dosen.getDosen);
app.post('/dosen', dosen.createDosen);
app.put('/dosen/:id', dosen.updateDosen);
app.delete('/dosen/:id', dosen.deleteDosen);

app.listen(3000, () => {
    console.log("Server is running on http://localhost:3000");
});
