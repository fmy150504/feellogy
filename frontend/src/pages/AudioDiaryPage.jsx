// frontend/src/pages/AudioDiaryPage.jsx

import React, { useState, useEffect } from 'react';
import Header from '../components/Header';
import Footer from '../components/Footer';

const BASE_URL = import.meta.env.VITE_API_URL;
const API_URL = `${BASE_URL}/audio`;

// --- Komponen Audio Player Sederhana ---
const MiniAudioPlayer = ({ episode, onClose }) => {
    if (!episode) return null;

    return (
        <div className="fixed bottom-0 left-0 right-0 bg-purple-800 text-white p-4 shadow-2xl z-50">
            <div className="container mx-auto flex items-center justify-between">
                <div>
                    <p className="text-sm font-semibold">Memutar Sekarang:</p>
                    <h3 className="text-lg font-bold">{episode.title}</h3>
                </div>
                <audio controls autoPlay src={episode.audio_url} className="w-64 md:w-96">
                    Browser Anda tidak mendukung elemen audio.
                </audio>
                <button 
                    onClick={onClose}
                    className="text-white hover:text-gray-300 ml-4 text-xl"
                >
                    &times; {/* Simbol 'X' untuk menutup */}
                </button>
            </div>
        </div>
    );
};


// --- Halaman Utama Audio Diary ---
const AudioDiaryPage = () => {
    const [episodes, setEpisodes] = useState([]);
    const [isLoading, setIsLoading] = useState(true);
    const [error, setError] = useState(null);
    const [currentEpisode, setCurrentEpisode] = useState(null); // Episode yang sedang dimainkan

    // Fungsi untuk mengambil semua episode
    const fetchEpisodes = async () => {
        setIsLoading(true);
        setError(null);
        try {
            const response = await fetch(API_URL);
            if (!response.ok) {
                throw new Error('Gagal memuat episode podcast.');
            }
            const data = await response.json();
            setEpisodes(data.data);
        } catch (err) {
            setError(err.message);
        } finally {
            setIsLoading(false);
        }
    };

    // Fungsi untuk memutar episode acak (sesuai tombol di Homepage)
    const playRandomEpisode = async () => {
        setCurrentEpisode(null); // Stop episode saat ini jika ada
        try {
            const response = await fetch(`${API_URL}/random`);
            if (!response.ok) {
                throw new Error('Gagal memuat episode acak.');
            }
            const data = await response.json();
            setCurrentEpisode(data.data);
        } catch (err) {
            alert('Gagal memuat episode acak. Coba lagi.');
        }
    };

    useEffect(() => {
        fetchEpisodes();
    }, []);

    return (
        <div className="min-h-screen flex flex-col">
            <Header />
            <main className="flex-grow container mx-auto px-6 py-12">
                
                <h1 className="text-4xl font-extrabold text-gray-800 mb-2 text-center">🎧 Audio Diary (Podcast Feellogy)</h1>
                <p className="text-lg text-gray-500 mb-8 text-center max-w-3xl mx-auto">
                    Dengarkan kisah penyembuhan, pengalaman emosional, dan diskusi ringan tentang kesehatan mental bersama tim ahli.
                </p>

                <div className="text-center mb-10">
                    <button 
                        onClick={playRandomEpisode}
                        className="px-6 py-3 bg-purple-500 text-white font-bold rounded-full hover:bg-purple-600 transition shadow-md"
                    >
                        Mulai Mendengar Episode Acak
                    </button>
                </div>

                <div className="max-w-4xl mx-auto">
                    {isLoading && <p className="text-center text-gray-500">Memuat episode...</p>}
                    {error && <p className="text-center text-red-500">Error: {error}</p>}

                    <div className="space-y-4">
                        {!isLoading && episodes.length === 0 && (
                            <p className="text-gray-500 italic text-center">Belum ada episode podcast yang tersedia.</p>
                        )}
                        
                        {episodes.map((ep) => (
                            <div key={ep._id} className="p-4 bg-white border border-gray-200 rounded-lg shadow-sm flex justify-between items-center hover:bg-gray-50 transition">
                                <div>
                                    <h3 className="text-xl font-semibold text-gray-800">{ep.title}</h3>
                                    <p className="text-sm text-gray-600 mt-1 line-clamp-2">{ep.description}</p>
                                    <span className="text-xs text-purple-500 font-medium mt-1 block">Durasi: {ep.duration}</span>
                                </div>
                                
                                <button
                                    onClick={() => setCurrentEpisode(ep)}
                                    className="px-4 py-2 bg-green-500 text-white font-semibold rounded-full hover:bg-green-600 transition ml-4"
                                >
                                    ▶️ Putar
                                </button>
                            </div>
                        ))}
                    </div>
                </div>

            </main>
            
            <MiniAudioPlayer 
                episode={currentEpisode} 
                onClose={() => setCurrentEpisode(null)} 
            />
            <Footer />
        </div>
    );
};

export default AudioDiaryPage;