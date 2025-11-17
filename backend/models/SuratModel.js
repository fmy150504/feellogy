const mongoose = require('mongoose');

const SuratSchema = new mongoose.Schema({
    // Judul surat
    title: {
        type: String,
        required: [true, 'Judul surat wajib diisi.'],
        trim: true,
        maxlength: [100, 'Judul tidak boleh melebihi 100 karakter.']
    },
    // Isi utama curhatan
    content: {
        type: String,
        required: [true, 'Isi surat wajib diisi.']
    },
    // Status untuk menentukan apakah surat akan dipublikasikan ke web atau hanya ke tim ahli
    is_published: {
        type: Boolean,
        default: false, // Default: hanya ke tim ahli (false), true jika publik
    },
    // Jumlah likes/dukungan dari pengguna lain (hanya untuk surat yang dipublikasikan)
    likes_count: {
        type: Number,
        default: 0
    },
    // Tanggal surat dibuat
    createdAt: {
        type: Date,
        default: Date.now
    }
}, {
    // Opsional: menambahkan field updatedAt secara otomatis
    timestamps: true 
});

// Membuat model dari skema
const SuratModel = mongoose.model('Surat', SuratSchema);

module.exports = SuratModel;