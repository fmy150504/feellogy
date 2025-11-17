// frontend/src/components/Header.jsx (Revisi Total Sesuai Figma)

import React, { useContext } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import AuthContext from '../context/AuthContext'; 
// Asumsi Anda menggunakan AuthContext dari Langkah 19

const Header = () => {
    const { user, logout, isAuthenticated } = useContext(AuthContext);
    const navigate = useNavigate();

    const handleLogout = () => {
        logout();
        navigate('/');
    };
    
    // Warna teks menu disamarkan dengan warna Figma (Ungu kehitaman)
    const linkClasses = "text-sm font-medium text-[#4B0082] hover:text-purple-600 transition"; 

    return (
        <header className="py-6 px-6 bg-white border-b border-gray-100">
            {/* Batasan Konten Tengah */}
            <div className="container mx-auto max-w-7xl flex justify-between items-center"> 
                
                {/* Logo Feellogy (Kiri Atas) */}
                <Link to="/" className="text-2xl font-serif font-extrabold text-[#4B0082] mr-4 sm:mr-8 whitespace-nowrap">
                    Feellogy
                </Link>

                {/* Navigasi Kanan */}
                <nav className="flex items-center space-x-4 sm:space-x-8 overflow-x-auto pb-1">
                    {/* Link Navigasi Utama */}
                    <Link to="/about" className={linkClasses}>Tentang Kami</Link>
                    <Link to="/surat" className={linkClasses}>Surat Anonim</Link>
                    <Link to="/audio" className={linkClasses}>Audio Diary</Link>
                    <Link to="/quiz" className={linkClasses}>Mind Quiz</Link>
                    
                    {/* Tombol Login/Logout */}
                    {isAuthenticated ? (
                        <>
                            <span className="text-sm font-semibold text-purple-700">Halo, {user.username}</span>
                            <button 
                                onClick={handleLogout}
                                className="px-5 py-2 text-sm font-medium text-white bg-red-500 rounded-lg hover:bg-red-600 transition"
                            >
                                Logout
                            </button>
                        </>
                    ) : (
                        <Link 
                            to="/login" 
                            className="px-5 py-2 text-sm font-medium text-white bg-purple-600 rounded-lg hover:bg-purple-700 transition shadow-sm"
                        >
                            Masuk
                        </Link>
                    )}
                </nav>

            </div>
        </header>
    );
};

export default Header;