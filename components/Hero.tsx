
'use client';

import React, { useEffect, useState } from 'react';
import { preload } from 'react-dom';
import Image from 'next/image';
import { Wifi } from 'lucide-react';

// Fond de l'accueil : les variantes WebP que l'optimiseur de Vercel servait (mêmes octets, même choix selon
// l'écran), figées dans public/images/accueil pour garder le rendu validé sans optimiseur d'images.
// 40 Ko sur téléphone au lieu des 475 Ko de l'original.
const FOND_ACCUEIL = '/images/accueil/pastel-leaves-hero.webp';
const FOND_ACCUEIL_VARIANTES = [640, 750, 828, 1080, 1200]
    .map((largeur) => `/images/accueil/pastel-leaves-hero-${largeur}.webp ${largeur}w`)
    .concat(`${FOND_ACCUEIL} 1920w`)
    .join(', ');

export const Hero: React.FC = () => {
    preload(FOND_ACCUEIL, { as: 'image', imageSrcSet: FOND_ACCUEIL_VARIANTES, imageSizes: '100vw', fetchPriority: 'high' });
    const [isVisible, setIsVisible] = useState(false);

    useEffect(() => {
        const timer = setTimeout(() => setIsVisible(true), 300);
        return () => clearTimeout(timer);
    }, []);
    return (
        <section id="accueil" className="relative pt-32 md:pt-36 pb-12 md:pb-20 overflow-hidden">
            {/* Pastel Leaves Background Overlay */}
            <div className="absolute inset-0 z-0 opacity-60 pointer-events-none">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                    src={FOND_ACCUEIL}
                    srcSet={FOND_ACCUEIL_VARIANTES}
                    sizes="100vw"
                    alt=""
                    fetchPriority="high"
                    decoding="async"
                    className="object-cover"
                    style={{ position: 'absolute', height: '100%', width: '100%', left: 0, top: 0, right: 0, bottom: 0, color: 'transparent' }}
                />
            </div>

            <div className="relative z-10 max-w-7xl mx-auto px-6 md:px-8">
                <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
                    {/* Left side - Text content, aligned with menu (center on mobile) */}
                    <div className="lg:pr-8 text-center lg:text-left">
                        <p className="font-medium text-brand-sage-gray mb-4 text-sm md:text-sm tracking-wide uppercase">Cabinet d'expertise comptable – Montpellier & France entière</p>
                        <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold text-brand-sage-dark leading-tight sm:leading-10 md:leading-[1.1] lg:leading-none tracking-tight max-w-xl mx-auto lg:mx-0">
                            Cigale Conseil, experte-comptable engagée pour les sociétés
                        </h1>
                        <p className="mt-6 md:mt-6 text-base md:text-lg text-brand-sage-gray max-w-lg mx-auto lg:mx-0 leading-relaxed">
                            Cigale Conseil accompagne les entrepreneurs, freelances et structures engagées avec une comptabilité claire, pédagogique et alignée avec leurs valeurs.
                        </p>
                        <div className="mt-8 md:mt-8 flex flex-col sm:flex-row gap-4 md:gap-4 items-center justify-center lg:justify-start w-full sm:w-auto px-4 sm:px-0">
                            <a href="#contact" className="w-full sm:w-auto bg-brand-blue-main text-white px-6 md:px-8 py-3 md:py-3 rounded-xl font-semibold text-base hover:bg-brand-blue-soft shadow-lg transition-all duration-300 transform hover:scale-105 flex justify-center">
                                Prendre RDV
                            </a>
                            <a href="#a-propos" className="w-full sm:w-auto bg-transparent border-2 border-brand-blue-main text-brand-blue-main px-6 md:px-8 py-3 md:py-3 rounded-xl font-semibold text-base hover:bg-brand-pink-soft/30 transition-colors duration-300 flex justify-center">
                                Découvrir mon approche
                            </a>
                        </div>
                        <p className="mt-6 text-sm md:text-sm text-brand-blue-main font-semibold">Inscrite à l'Ordre des experts-comptables d'Occitanie</p>
                    </div>

                    {/* Right side - Image shifted right (center on mobile) */}
                    <div className="relative mx-auto lg:ml-auto lg:mr-0 max-w-md perspective-1000">
                        <div className="relative z-10 bg-gradient-to-br from-brand-pink-soft to-brand-pink-medium/30 rounded-[2rem] p-2 shadow-2xl transform rotate-2 hover:rotate-0 transition-all duration-700 ease-out hover:scale-[1.02]">
                            <Image
                                src="https://cdn.cigaleconseil.fr/illustrations/photo-eva-1.webp"
                                alt="Eva Perez, experte-comptable"
                                width={600}
                                height={750}
                                className="rounded-[1.8rem] w-full h-auto object-cover shadow-inner"
                                priority
                            />
                        </div>
                        {/* Decorative elements behind */}
                        <div className="absolute top-10 -right-6 w-full h-full bg-brand-sage-light/30 rounded-[2rem] -z-10 rotate-6" />
                        <div className="absolute -bottom-6 -left-6 w-24 h-24 bg-brand-blue-main/10 rounded-full blur-2xl -z-10" />

                        {/* 100% Digital Badge */}
                        <div className="absolute -top-3 -right-3 bg-gradient-to-br from-brand-orange to-brand-orange/80 text-white px-4 py-2.5 rounded-2xl shadow-lg z-20 flex items-center gap-2 transform hover:scale-105 transition-transform duration-300">
                            <Wifi size={18} strokeWidth={2.5} />
                            <span className="font-bold text-sm whitespace-nowrap">100% Digital</span>
                        </div>

                        <div className="absolute -bottom-5 left-1/2 -translate-x-1/2 bg-white/90 backdrop-blur-md border border-white/40 px-6 py-3 rounded-2xl shadow-xl text-sm text-brand-sage-dark font-medium whitespace-nowrap z-20">
                            Eva Perez – Experte-comptable
                        </div>
                    </div>
                </div>

            </div>
        </section>
    );
};
