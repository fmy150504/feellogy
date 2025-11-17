import React, { useState, useEffect } from 'react';
import Header from '../components/Header';
import Footer from '../components/Footer';

const BASE_URL = import.meta.env.VITE_API_URL;
const API_URL = `${BASE_URL}/surat`;
const LIMIT = 4; // Batas surat per halaman

// --- Komponen Kartu Surat (Daftar) ---
const NewSuratCard = ({ surat, handleLike, isLiking }) => {
    
    // Fungsi untuk membatasi tampilan konten (misal: hanya 50 kata pertama)
    const truncatedContent = surat.content.split(' ').slice(0, 50).join(' ') + (surat.content.split(' ').length > 50 ? '...' : '');

    return (
        // Wrapper Card: Abu-abu terang, rounded
        <div className="bg-gray-100 p-4 rounded-xl shadow-md border border-gray-300 relative h-48 flex flex-col justify-between hover:shadow-lg transition">
            
            {/* Konten Surat (Dibuat agar bisa diklik untuk detail) */}
            <div className="text-gray-700 text-sm overflow-hidden flex-grow cursor-pointer">
                <h3 className="font-bold text-base mb-1 text-purple-700">{surat.title}</h3>
                <p className="line-clamp-3">{truncatedContent}</p>
            </div>
            
            {/* Tombol Dukungan di Kanan Bawah */}
            <div className="absolute right-3 bottom-3">
                <button
                    onClick={() => handleLike(surat._id)} // Memanggil handleLike dari Parent
                    className="flex items-center space-x-1 px-3 py-1 bg-purple-500 text-white font-bold rounded-full hover:bg-purple-600 transition disabled:opacity-50 shadow-lg text-sm"
                    disabled={isLiking}
                >
                    <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24">
                        <path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z"/>
                    </svg>
                    <span>{surat.likes_count} Dukungan</span>
                </button>
            </div>
        </div>
    );
};


// --- Komponen Form Pengiriman Surat ---
const SuratForm = ({ fetchSurat }) => {
    const [title, setTitle] = useState('');
    const [content, setContent] = useState('');
    const [isPublished, setIsPublished] = useState(false);
    const [message, setMessage] = useState('');
    const [isLoading, setIsLoading] = useState(false);

    const handleSubmit = async (e) => {
        e.preventDefault();
        setIsLoading(true);
        setMessage('');

        if (!title.trim() || !content.trim()) {
            setMessage('Judul dan isi surat tidak boleh kosong.');
            setIsLoading(false);
            return;
        }

        try {
            const response = await fetch(API_URL, {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify({ title, content, is_published: isPublished }),
            });

            const data = await response.json();

            if (response.ok) {
                setMessage(data.message + (isPublished ? " Surat Anda akan muncul di daftar publik." : " Surat Anda telah diteruskan ke tim ahli."));
                setTitle('');
                setContent('');
                setIsPublished(false);
                if (isPublished) {
                    fetchSurat(); // Refresh daftar setelah submit yang dipublikasikan
                }
            } else {
                setMessage('Gagal mengirim surat: ' + data.message);
            }
        } catch (error) {
            setMessage('Terjadi kesalahan jaringan.');
        } finally {
            setIsLoading(false);
        }
    };

    return (
        <div className="w-full max-w-2xl mx-auto p-6 bg-white rounded-xl shadow-lg border border-gray-100">
            
            <h2 className="text-3xl font-bold text-purple-700 mb-6 text-center">Tulis Surat Anonim</h2>
            
            {message && (
                <div className={`p-3 mb-4 rounded text-sm ${message.includes('Gagal') ? 'bg-red-100 text-red-700' : 'bg-green-100 text-green-700'}`}>
                    {message}
                </div>
            )}

            <form onSubmit={handleSubmit}>
                <div className="mb-4">
                    <label htmlFor="title" className="block text-gray-700 font-medium mb-1">Judul Surat</label>
                    <input
                        type="text"
                        id="title"
                        value={title}
                        onChange={(e) => setTitle(e.target.value)}
                        className="w-full p-3 border border-gray-300 rounded-lg focus:ring-purple-500 focus:border-purple-500 bg-white text-gray-800"
                        placeholder="Berikan judul singkat"
                        disabled={isLoading}
                    />
                </div>
                
                <div className="mb-6">
                    <label htmlFor="content" className="block text-gray-700 font-medium mb-1">Isi Curhatan</label>
                    <textarea
                        id="content"
                        value={content}
                        onChange={(e) => setContent(e.target.value)}
                        rows="6"
                        className="w-full p-3 border border-gray-300 rounded-lg focus:ring-purple-500 focus:border-purple-500 resize-none bg-white text-gray-800"
                        placeholder="Tuliskan apa yang Anda rasakan..."
                        disabled={isLoading}
                    />
                </div>
                
                {/* Opsi Publikasi */}
                <div className="mb-6 flex items-start">
                    <input
                        type="checkbox"
                        id="publish-option"
                        checked={isPublished}
                        onChange={(e) => setIsPublished(e.target.checked)}
                        className="mt-1 h-4 w-4 text-purple-600 border-gray-300 rounded focus:ring-purple-500 bg-white"
                        disabled={isLoading}
                    />
                    <label htmlFor="publish-option" className="ml-3 text-sm text-gray-700">
                        Saya <b>mengizinkan</b> surat ini untuk <b>dipublikasikan</b> secara anonim di website ini.
                        <span className="block text-xs text-gray-500 mt-1">(Jika tidak dicentang, surat hanya akan dibaca oleh Tim Ahli)</span>
                    </label>
                </div>
                
                <button
                    type="submit"
                    className="w-full py-3 bg-purple-600 text-white font-bold rounded-lg hover:bg-purple-700 transition disabled:bg-gray-400"
                    disabled={isLoading}
                >
                    {isLoading ? 'Mengirim...' : 'Kirim Surat'}
                </button>
            </form>
        </div>
    );
};


// --- Halaman Utama Surat Anonim ---
const SuratAnonimPage = () => {
    const [allSurat, setAllSurat] = useState([]); // Menyimpan semua surat terurut
    const [isLoadingList, setIsLoadingList] = useState(true); 
    const [errorList, setErrorList] = useState(null);
    const [page, setPage] = useState(1); 
    const [isLiking, setIsLiking] = useState(false);

    const fetchSurat = async () => {
        setIsLoadingList(true);
        setErrorList(null);
        try {
            const response = await fetch(`${API_URL}/published`); 
            if (!response.ok) {
                throw new Error('Gagal memuat daftar surat.');
            }
            const data = await response.json();
            
            // --- Logika Sorting di Frontend ---
            const sortedSurat = data.data.sort((a, b) => {
                // Urutkan dari likes_count terbanyak ke tersedikit
                return b.likes_count - a.likes_count;
            });

            setAllSurat(sortedSurat);
        } catch (err) {
            setErrorList(err.message);
        } finally {
            setIsLoadingList(false);
        }
    };

    const handleLike = async (id) => {
        if (isLiking) return;

        setIsLiking(true);
        try {
            await fetch(`${API_URL}/like/${id}`, { method: 'POST' });
            fetchSurat(); // Refresh daftar setelah like
        } catch (error) {
            console.error('Gagal memberi like:', error);
        } finally {
            setIsLiking(false);
        }
    };
    
    // Panggil fetch surat saat komponen dimuat atau saat like
    useEffect(() => {
        fetchSurat(); 
        // Reset page ke 1 setiap kali data baru di-fetch (misal setelah like)
        setPage(1); 
    }, []); 

    // --- Logika Pagination ---
    const startIndex = (page - 1) * LIMIT;
    const endIndex = page * LIMIT;
    const currentSuratPage = allSurat.slice(startIndex, endIndex);
    const totalPages = Math.ceil(allSurat.length / LIMIT);

    return (
        <div className="min-h-screen flex flex-col">
            <Header />
            <main className="flex-grow container mx-auto px-6 py-12 max-w-7xl">
                
                {/* Judul Halaman */}
                <h1 className="text-4xl font-extrabold text-purple-700 mb-2 text-center">Surat Anonim</h1>
                <p className="text-lg text-gray-700 mb-10 text-center">
                    Berbagi dan baca cerita tanpa nama karena setiap perasaan butuh ruang untuk dimengerti
                </p>

                {/* --- 1. DAFTAR SURAT (Layout 2x2) --- */}
                <section className="mb-16">
                    <h2 className="sr-only">Dukungan dari Komunitas</h2>
                    
                    {isLoadingList && <p className="text-center text-gray-500">Memuat surat...</p>}
                    {errorList && <p className="text-center text-red-500">Error: {errorList}</p>}

                    {/* Grid 2x2 (di desktop) dan tumpukan (di mobile) */}
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-5xl mx-auto">
                        
                        {!isLoadingList && currentSuratPage.length === 0 && allSurat.length === 0 && (
                            <p className="text-gray-500 italic md:col-span-2 text-center">Belum ada surat yang dipublikasikan.</p>
                        )}
                        {currentSuratPage.map((surat) => (
                            <NewSuratCard 
                                key={surat._id} 
                                surat={surat} 
                                handleLike={handleLike} 
                                isLiking={isLiking}
                            />
                        ))}
                    </div>
                    
                    {/* --- Kontrol Pagination --- */}
                    {allSurat.length > LIMIT && (
                        <div className="text-center mt-8 flex justify-center space-x-4">
                            
                            {/* Tombol Back */}
                            <button 
                                onClick={() => setPage(page => page - 1)}
                                disabled={page === 1}
                                className="px-6 py-2 border border-purple-500 text-purple-700 rounded-full hover:bg-purple-50 transition disabled:opacity-50 bg-white"
                            >
                                « Sebelumnya
                            </button>

                            {/* Tombol Next */}
                            <button 
                                onClick={() => setPage(page => page + 1)}
                                disabled={page >= totalPages}
                                className="px-6 py-2 border border-purple-500 text-purple-700 rounded-full hover:bg-purple-50 transition disabled:opacity-50 bg-white"
                            >
                                Selanjutnya »
                            </button>
                        </div>
                    )}
                </section>


                {/* --- 2. FORM TULIS SURAT (Ditempatkan di tengah halaman) --- */}
                <section className="mt-16 pt-8 border-t border-gray-200">
                    <SuratForm fetchSurat={fetchSurat} /> 
                </section>

            </main>
            <Footer />
        </div>
    );
};

export default SuratAnonimPage;