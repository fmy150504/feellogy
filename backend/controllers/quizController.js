const Quiz = require('../models/QuizModel');
const Result = require('../models/ResultModel');

// --- Konfigurasi Bobot Stres (Healing Prompt) ---
// Tentukan batas skor untuk tiap kategori stres
const STRESS_THRESHOLDS = {
    RINGAN: 10,  // Skor 0 - 10
    SEDANG: 25, // Skor 11 - 25
    BERAT: Infinity // Skor 26 ke atas
};

// Fungsi untuk menentukan level stres berdasarkan skor
const determineStressLevel = (score) => {
    if (score <= STRESS_THRESHOLDS.RINGAN) {
        return 'Ringan';
    } else if (score <= STRESS_THRESHOLDS.SEDANG) {
        return 'Sedang';
    } else {
        return 'Berat';
    }
};

// @desc    Mendapatkan semua pertanyaan kuis
// @route   GET /api/quiz/questions
// @access  Public
const getQuizQuestions = async (req, res) => {
    try {
        // Ambil semua pertanyaan (untuk memudahkan frontend)
        const questions = await Quiz.find().select('-__v'); 

        res.status(200).json({ 
            message: 'Daftar pertanyaan kuis berhasil dimuat', 
            count: questions.length,
            data: questions 
        });
    } catch (error) {
        res.status(500).json({ message: 'Gagal memuat pertanyaan.', error: error.message });
    }
};

// @desc    Menyimpan hasil kuis dan mengembalikan level stres/healing prompt
// @route   POST /api/quiz/submit
// @access  Public (Untuk pengguna anonim)
const submitQuiz = async (req, res) => {
    // Diasumsikan req.body berisi array jawaban: [{ question_id: '...', selected_score: 3 }, ...]
    const { answers } = req.body;
    // const user_id = req.user._id; // Akan digunakan setelah autentikasi

    if (!answers || answers.length === 0) {
        return res.status(400).json({ message: 'Jawaban kuis wajib diisi.' });
    }

    // 1. Hitung Total Skor
    const totalScore = answers.reduce((sum, answer) => sum + (answer.selected_score || 0), 0);
    
    // 2. Tentukan Tingkat Stres
    const stressLevel = determineStressLevel(totalScore);

    try {
        // 3. Simpan Hasil (Saat ini tanpa user_id)
        const newResult = await Result.create({
            total_score: totalScore,
            stress_level: stressLevel,
            answers: answers,
            // user_id: user_id // Uncomment ini setelah Login/Register siap
        });

        // 4. Response Healing Prompt (Teks Penyemangat)
        const healingPrompt = getHealingPrompt(stressLevel);

        res.status(201).json({ 
            message: 'Kuis berhasil diselesaikan.',
            total_score: totalScore,
            stress_level: stressLevel,
            healing_prompt: healingPrompt, // <-- Langsung masuk ke healing prompt
            result_id: newResult._id,
        });

    } catch (error) {
        res.status(500).json({ message: 'Gagal memproses hasil kuis.', error: error.message });
    }
};


// --- FUNGSI GENERATOR HEALING PROMPT (Simulasi Teks Penyemangat) ---
const getHealingPrompt = (level) => {
    switch (level) {
        case 'Ringan':
            return {
                title: "Hebat! Pertahankan Keseimbangan Anda.",
                text: "Emosi Anda dalam kondisi yang baik. Ingatlah untuk tetap memberikan diri Anda waktu sejenak untuk bersyukur atas hal-hal kecil hari ini.",
                recommendation: "Coba jelajahi Audio Diary untuk inspirasi harian."
            };
        case 'Sedang':
            return {
                title: "Tidak apa-apa untuk merasa lelah.",
                text: "Anda telah melalui banyak hal. Jangan biarkan stres menumpuk. Izinkan diri Anda beristirahat dan memproses emosi tanpa menghakimi.",
                recommendation: "Kami sarankan Anda mencoba menulis Surat Anonim untuk melepaskan beban pikiran."
            };
        case 'Berat':
            return {
                title: "Anda tidak sendirian. Kami ada untuk Anda.",
                text: "Beban yang Anda rasakan terlihat berat. Penting untuk mencari dukungan sekarang. Ingat, meminta bantuan adalah kekuatan, bukan kelemahan.",
                recommendation: "Silakan cari bantuan profesional atau hubungi layanan darurat mental health. Anda juga bisa menulis surat rahasia untuk Tim Ahli kami."
            };
        default:
            return { title: "Refleksi", text: "Terima kasih sudah mencoba kuis ini. Mari kita jaga diri kita dengan lebih baik.", recommendation: "" };
    }
};

module.exports = {
    getQuizQuestions,
    submitQuiz,
};

// @desc    Mendapatkan hasil kuis detail berdasarkan ID (Memerlukan Login)
// @route   GET /api/quiz/result/:id
// @access  Private
const getResultById = async (req, res) => {
    // Karena sudah melalui middleware 'protect', req.user sudah tersedia.
    // Logic: Ambil hasil kuis, dan pastikan user_id di hasil kuis cocok dengan req.user._id
    
    // Simplifikasi untuk saat ini:
    res.status(200).json({
        message: 'Akses hasil kuis detail berhasil!',
        resultId: req.params.id,
        user: req.user.username, // Bukti bahwa user sudah terautentikasi
        detail: 'Ini adalah hasil analisis mendalam yang hanya bisa dilihat oleh user yang login.'
    });
};

module.exports = {
    getQuizQuestions,
    submitQuiz,
    getResultById, // <-- Export fungsi baru
};