import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import Header from '../components/Header';
import Footer from '../components/Footer';

const BASE_URL = import.meta.env.VITE_API_URL;
const API_URL_QUESTIONS = `${BASE_URL}/quiz/questions`;
const API_URL_SUBMIT = `${BASE_URL}/quiz/submit`;

// --- Komponen Healing Prompt Display ---
const HealingPromptDisplay = ({ result }) => {
    return (
        <div className="bg-purple-50 p-8 rounded-xl shadow-lg border border-purple-200 text-center">
            <h2 className="text-3xl font-bold text-purple-700 mb-4">{result.healing_prompt.title}</h2>
            <p className={`text-xl font-semibold mb-2 ${result.stress_level === 'Berat' ? 'text-red-600' : 'text-green-600'}`}>
                Tingkat Stres Anda: {result.stress_level} ({result.total_score} Poin)
            </p>
            <p className="text-gray-700 mb-6 max-w-lg mx-auto">
                {result.healing_prompt.text}
            </p>
            
            <p className="text-gray-800 font-medium mb-4">
                Saran Feellogy: {result.healing_prompt.recommendation}
            </p>

            <Link 
                to="/login"
                className="inline-block px-6 py-2 bg-purple-600 text-white font-bold rounded-full hover:bg-purple-700 transition shadow-md"
            >
                Lihat Hasil Lebih Detail (Login Diperlukan)
            </Link>
        </div>
    );
};

// --- Halaman Utama Mind Quiz ---
const MindQuizPage = () => {
    const [questions, setQuestions] = useState([]);
    const [answers, setAnswers] = useState({});
    const [isLoading, setIsLoading] = useState(true);
    const [error, setError] = useState(null);
    const [result, setResult] = useState(null);
    const [isSubmitting, setIsSubmitting] = useState(false);

    // 1. Ambil Pertanyaan
    useEffect(() => {
        const fetchQuestions = async () => {
            try {
                const response = await fetch(API_URL_QUESTIONS);
                if (!response.ok) {
                    throw new Error('Gagal memuat pertanyaan kuis.');
                }
                const data = await response.json();
                setQuestions(data.data);
            } catch (err) {
                setError(err.message);
            } finally {
                setIsLoading(false);
            }
        };
        fetchQuestions();
    }, []);

    // Handle Perubahan Jawaban
    const handleAnswerChange = (questionId, scoreValue) => {
        setAnswers(prev => ({
            ...prev,
            [questionId]: scoreValue,
        }));
    };

    // 2. Submit Kuis
    const handleSubmitQuiz = async () => {
        setIsSubmitting(true);
        setError(null);
        
        // Cek apakah semua pertanyaan sudah dijawab
        if (Object.keys(answers).length !== questions.length) {
            alert('Mohon jawab semua pertanyaan terlebih dahulu.');
            setIsSubmitting(false);
            return;
        }

        // Format jawaban untuk API
        const formattedAnswers = questions.map(q => ({
            question_id: q._id,
            selected_score: answers[q._id] || 0, // Pastikan skor ada
        }));

        try {
            const response = await fetch(API_URL_SUBMIT, {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ answers: formattedAnswers }),
            });

            const data = await response.json();

            if (response.ok) {
                setResult(data);
            } else {
                setError(data.message || 'Gagal memproses kuis.');
            }
        } catch (err) {
            setError('Terjadi kesalahan jaringan saat mengirim kuis.');
        } finally {
            setIsSubmitting(false);
        }
    };

    // Tampilan hasil jika sudah ada
    if (result) {
        return (
            <div className="min-h-screen flex flex-col">
                <Header />
                <main className="flex-grow container mx-auto px-6 py-12 flex justify-center items-center">
                    <HealingPromptDisplay result={result} />
                </main>
                <Footer />
            </div>
        );
    }
    
    // Tampilan kuis
    return (
        <div className="min-h-screen flex flex-col">
            <Header />
            <main className="flex-grow container mx-auto px-6 py-12 max-w-3xl">
                <h1 className="text-4xl font-extrabold text-gray-800 mb-2 text-center">🧠 Mind Quiz: Cek Kondisi Batin Anda</h1>
                <p className="text-lg text-gray-500 mb-10 text-center">
                    Jawab pertanyaan ini secara jujur untuk mendapatkan gambaran tingkat stres Anda dan saran penyembuhan instan.
                </p>

                {isLoading && <p className="text-center text-gray-500">Memuat pertanyaan...</p>}
                {error && <p className="text-center text-red-500">Error: {error}</p>}

                {!isLoading && !error && questions.length === 0 && (
                     <p className="text-center text-gray-500">
                         Saat ini belum ada pertanyaan kuis yang tersedia.
                     </p>
                )}
                
                <div className="space-y-8">
                    {questions.map((q, index) => (
                        <div key={q._id} className="p-6 bg-white rounded-lg shadow-md border border-gray-100">
                            <h3 className="text-xl font-semibold mb-4 text-gray-800">
                                {index + 1}. {q.question_text}
                            </h3>
                            <div className="space-y-3">
                                {q.options.map((option, optIndex) => (
                                    <label key={optIndex} className="flex items-center space-x-3 cursor-pointer p-3 border rounded-lg hover:bg-purple-50 transition">
                                        <input
                                            type="radio"
                                            name={`question-${q._id}`}
                                            value={option.score_value}
                                            checked={answers[q._id] === option.score_value}
                                            onChange={() => handleAnswerChange(q._id, option.score_value)}
                                            className="form-radio h-5 w-5 text-purple-600"
                                            disabled={isSubmitting}
                                        />
                                        <span className="text-gray-700">{option.option_text}</span>
                                    </label>
                                ))}
                            </div>
                        </div>
                    ))}
                </div>

                {questions.length > 0 && (
                    <div className="text-center mt-10">
                        <button
                            onClick={handleSubmitQuiz}
                            className="px-8 py-3 bg-green-500 text-white font-bold rounded-full hover:bg-green-600 transition shadow-lg disabled:bg-gray-400"
                            disabled={isSubmitting || Object.keys(answers).length !== questions.length}
                        >
                            {isSubmitting ? 'Memproses Hasil...' : 'Lihat Hasil & Healing Prompt'}
                        </button>
                    </div>
                )}
            </main>
            <Footer />
        </div>
    );
};

export default MindQuizPage;