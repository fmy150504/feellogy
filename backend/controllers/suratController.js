// backend/controllers/suratController.js

const Surat = require('../models/SuratModel');
const mongoose = require('mongoose');

// @desc    Membuat Surat Anonim Baru
// @route   POST /api/surat
// @access  Public
const createSurat = async (req, res) => {
    const { title, content, is_published } = req.body;

    // Lakukan validasi dasar
    if (!title || !content) {
        return res.status(400).json({ message: 'Judul dan isi surat wajib diisi.' });
    }

    try {
        const newSurat = await Surat.create({
            title,
            content,
            is_published: is_published || false, // Default ke false jika tidak dikirim
        });

        res.status(201).json({ 
            message: 'Surat berhasil dikirim!', 
            data: { 
                id: newSurat._id, 
                status: newSurat.is_published ? 'Dipublikasikan' : 'Hanya untuk tim ahli' 
            }
        });
    } catch (error) {
        res.status(500).json({ message: 'Gagal mengirim surat.', error: error.message });
    }
};

// @desc    Mendapatkan Surat-Surat yang Dipublikasikan
// @route   GET /api/surat/published
// @access  Public
const getPublishedSurat = async (req, res) => {
    try {
        // Cari semua surat yang statusnya is_published: true
        const publishedSurat = await Surat.find({ is_published: true })
            .sort({ createdAt: -1 }) // Urutkan dari yang terbaru
            .select('-__v -updatedAt'); // Kecualikan field teknis

        res.status(200).json({ 
            message: 'Daftar surat yang dipublikasikan', 
            count: publishedSurat.length,
            data: publishedSurat 
        });
    } catch (error) {
        res.status(500).json({ message: 'Gagal mengambil surat.', error: error.message });
    }
};

// @desc    Menambah Like pada Surat yang Dipublikasikan
// @route   POST /api/surat/like/:id
// @access  Public
const likeSurat = async (req, res) => {
    const { id } = req.params;

    // Pastikan ID valid
    if (!mongoose.Types.ObjectId.isValid(id)) {
        return res.status(404).json({ message: 'ID Surat tidak valid.' });
    }

    try {
        const updatedSurat = await Surat.findByIdAndUpdate(
            id,
            { $inc: { likes_count: 1 } }, // Tambah 1 pada likes_count
            { new: true, runValidators: true }
        );

        if (!updatedSurat) {
            return res.status(404).json({ message: 'Surat tidak ditemukan.' });
        }

        res.status(200).json({ 
            message: 'Dukungan/Like berhasil ditambahkan!', 
            likes: updatedSurat.likes_count 
        });
    } catch (error) {
        res.status(500).json({ message: 'Gagal menambah like.', error: error.message });
    }
};

module.exports = {
    createSurat,
    getPublishedSurat,
    likeSurat
};