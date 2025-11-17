// backend/routes/suratRoutes.js

const express = require('express');
const router = express.Router();
// Kita akan membuat file controller ini di Langkah 6
const suratController = require('../controllers/suratController'); 

// Route untuk mengirim surat baru (Anonim)
// POST /api/surat
router.post('/', suratController.createSurat);

// Route untuk mendapatkan semua surat yang diizinkan untuk dipublikasikan
// GET /api/surat/published
router.get('/published', suratController.getPublishedSurat);

// Route untuk menambah like pada surat (Contoh: menggunakan ID)
// POST /api/surat/like/:id
router.post('/like/:id', suratController.likeSurat);

module.exports = router;