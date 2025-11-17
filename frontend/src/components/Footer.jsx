// frontend/src/components/Footer.jsx (Revisi Total Sesuai Figma)

import React from 'react';
import { Link } from 'react-router-dom';

const Footer = () => {
    return (
        // Footer full-width dengan background ungu
        <footer className="bg-[#A98EFA] py-8 mt-12">
            <div className="container mx-auto px-6 max-w-7xl">
                
                {/* Layout 3 Kolom */}
                <div className="flex flex-col md:flex-row justify-between items-center text-white space-y-4 md:space-y-0">
                    
                    {/* Kolom 1: Tentang Kami */}
                    <Link to="/about" className="hover:underline text-white">Tentang Kami</Link>
                    
                    {/* Kolom 2: Media Sosial (Placeholder) */}
                    <Link to="/" className="hover:underline text-white">Media Sosial</Link> 

                    {/* Kolom 3: Kebijakan Privasi */}
                    <Link to="/privacy" className="hover:underline text-white">Kebijakan Privasi</Link>

                </div>

                <div className="text-center mt-6 text-sm text-white opacity-80">
                    &copy; {new Date().getFullYear()} Feellogy. All rights reserved.
                </div>
            </div>
        </footer>
    );
};

export default Footer;