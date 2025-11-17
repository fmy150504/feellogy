import React from 'react';
import Header from '../components/Header';
import Footer from '../components/Footer';

const PrivacyPolicyPage = () => {
    return (
        <div className="min-h-screen flex flex-col">
            <Header />
            <main className="flex-grow container mx-auto px-6 py-12 max-w-4xl">
                
                <h1 className="text-4xl font-extrabold text-gray-800 mb-8 text-center">Kebijakan Privasi Feellogy</h1>

                <section className="mb-8 p-6 bg-white rounded-lg shadow-md">
                    <h2 className="text-2xl font-bold text-purple-700 mb-4">1. Informasi yang Kami Kumpulkan</h2>
                    <p className="text-gray-700 mb-3">
                        Kami hanya mengumpulkan informasi yang diperlukan untuk menyediakan layanan kami, termasuk:
                    </p>
                    <ul className="list-disc list-inside text-gray-600 space-y-2 ml-4">
                        <li>**Data Akun:** Username, Email, dan password terenkripsi (saat mendaftar sebagai Feelmates).</li>
                        <li>**Data Anonim:** Isi curhatan, jawaban Mind Quiz, dan *likes* yang Anda kirimkan.</li>
                    </ul>

                    <h2 className="text-2xl font-bold text-purple-700 mt-6 mb-4">2. Anonimitas Surat</h2>
                    <p className="text-gray-700 mb-3">
                        Feellogy menjamin anonimitas penuh untuk semua Surat Anonim. Kami **tidak** mengaitkan Surat yang dipublikasikan dengan identitas pengguna (email atau nama).
                    </p>
                    <ul className="list-disc list-inside text-gray-600 space-y-2 ml-4">
                        <li>Surat yang ditujukan ke Tim Ahli bersifat rahasia dan tidak dipublikasikan.</li>
                        <li>Surat yang dipublikasikan hanya menampilkan konten dan tanggal, tanpa identitas pengirim.</li>
                    </ul>

                    <h2 className="text-2xl font-bold text-purple-700 mt-6 mb-4">3. Keamanan Data</h2>
                    <p className="text-gray-700">
                        Kami menggunakan enkripsi password (bcrypt) dan JWT untuk melindungi data akun Anda. Data mental health bersifat sangat sensitif dan kami berkomitmen untuk melindunginya sesuai standar keamanan tertinggi.
                    </p>
                </section>
                
                <section className="text-center mt-12">
                    <p className="text-sm text-gray-500">
                        Pembaruan terakhir: 14 November 2025
                    </p>
                </section>

            </main>
            <Footer />
        </div>
    );
};

export default PrivacyPolicyPage;