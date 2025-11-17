import React from 'react';
import Header from '../components/Header';
import Footer from '../components/Footer';

const AboutPage = () => {
    return (
        <div className="min-h-screen flex flex-col">
            <Header />
            <main className="flex-grow container mx-auto px-6 py-12 max-w-4xl">
                
                <h1 className="text-4xl font-extrabold text-gray-800 mb-8 text-center">Tentang Feellogy</h1>

                {/* Visi & Misi */}
                <section className="mb-10 p-6 bg-white rounded-lg shadow-md">
                    <h2 className="text-2xl font-bold text-purple-700 mb-4">Visi & Misi</h2>
                    <p className="text-gray-700 leading-relaxed mb-4">
                        Feellogy hadir sebagai ruang aman digital, didirikan atas keyakinan bahwa pemahaman emosi adalah kunci menuju penyembuhan diri sejati. Visi kami adalah menjadi platform refleksi emosional terdepan yang memberdayakan individu untuk menjalani kehidupan yang lebih sadar dan sehat mental.
                    </p>
                    <ul className="list-disc list-inside text-gray-600 space-y-2 ml-4">
                        <li>Menyediakan ruang anonim untuk berbagi pengalaman dan dukungan tanpa penghakiman.</li>
                        <li>Mengedukasi masyarakat tentang kesehatan mental melalui konten audio dan reflektif yang disiapkan oleh tim ahli.</li>
                        <li>Mendorong kesadaran diri melalui alat kuis dan panduan refleksi harian.</li>
                    </ul>
                </section>
                
                {/* Kontak dan Dukungan */}
                <section className="mb-10 p-6 bg-purple-50 rounded-lg shadow-md border border-purple-200">
                    <h2 className="text-2xl font-bold text-purple-700 mb-4">Hubungi Kami</h2>
                    <p className="text-gray-700 mb-4">
                        Kami menghargai setiap masukan, pertanyaan, atau tawaran kolaborasi. Silakan hubungi kami melalui email di bawah ini.
                    </p>
                    
                    <div className="space-y-3">
                        <p className="text-lg font-semibold text-gray-800">
                            Email Dukungan: <a href="mailto:support@feellogy.com" className="text-blue-500 hover:underline">support@feellogy.com</a>
                        </p>
                        <p className="text-lg font-semibold text-gray-800">
                            Kolaborasi & Bisnis: <a href="mailto:partnership@feellogy.com" className="text-blue-500 hover:underline">partnership@feellogy.com</a>
                        </p>
                    </div>
                </section>

                {/* Tim Ahli (Opsional) */}
                <section className="text-center mt-12">
                    <p className="text-gray-500 italic">
                        "The science of feelings, the art of healing."
                    </p>
                </section>

            </main>
            <Footer />
        </div>
    );
};

export default AboutPage;