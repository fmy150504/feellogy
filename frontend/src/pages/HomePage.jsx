import React from 'react';
import { Link } from 'react-router-dom';
import Header from '../components/Header';
import Footer from '../components/Footer';

// Komponen Kotak Fitur
const FeatureBox = ({ title, description, icon, color, link }) => (
    <Link to={link} className={`p-6 rounded-xl shadow-lg transition transform hover:scale-[1.03] ${color} flex flex-col justify-start text-left h-full border-4 border-white`}>
        <div className="text-4xl mb-3">{icon}</div>
        <h3 className="font-semibold text-lg">{title}</h3>
        <p className="text-sm mt-1">{description}</p>
    </Link>
);

const HomePage = () => {
    return (
        <div className="min-h-screen flex flex-col">
            <Header />
            
            <main className="flex-grow py-12">
                
                {/* Hero Section */}
                <section className="text-center mb-20 pt-16 container mx-auto max-w-4xl px-6">
                    <h1 className="text-6xl font-serif font-extrabold text-gray-800 mb-4">
                        The Science of Feelings<br />The Art of Healing
                    </h1>
                    <p className="text-xl text-gray-500 max-w-2xl mx-auto mb-8">
                        Jelajahi surat anonim, audio diary, dan prompt penyembuhan untuk memahami emosi secara mendalam.
                    </p>
                    
                    {/* Tombol Mulai Mendengar (Play Random Audio) */}
                    <button className="px-8 py-3 bg-purple-300 text-purple-800 font-bold rounded-full hover:bg-purple-400 transition shadow-md">
                        Mulai Mendengar
                    </button>
                </section>
                
                {/* Fitur Utama */}
                <section className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 container mx-auto max-w-7xl px-6">
                    <FeatureBox
                        title="Surat Anonim"
                        description="Tempat berbagi kisah personal secara rahasia."
                        icon="💌"
                        color="bg-green-100 border border-green-300 text-green-800"
                        link="/surat"
                    />
                    <FeatureBox
                        title="Audio Diary"
                        description="Dengarkan cerita nyata dan pengalaman penyembuhan."
                        icon="🎧"
                        color="bg-purple-100 border border-purple-300 text-purple-800"
                        link="/audio"
                    />
                    <FeatureBox
                        title="Mind Quiz"
                        description="Kuis ringan untuk mengenal suasana hati dan pikiran."
                        icon="🧠"
                        color="bg-green-100 border border-green-300 text-green-800"
                        link="/quiz"
                    />
                </section>
                
                {/* Komunitas */}
                <section className="text-center mt-20 container mx-auto max-w-4xl">
                    <h2 className="text-3xl font-bold text-gray-800 mb-3">
                        Bergabung dengan Feelmates
                    </h2>
                    <p className="text-lg text-gray-600 mb-6">
                        Ajak pengunjung ikut komunitas berbagi cerita dan mendengarkan satu sama lain.
                    </p>
                    <Link 
                        to="/register" 
                        className="px-8 py-3 bg-green-300 text-green-800 font-bold rounded-full hover:bg-green-400 transition shadow-md"
                    >
                        Gabung Sekarang
                    </Link>
                </section>

            </main>

            <Footer />
        </div>
    );
};

export default HomePage;