'use client';

import React from 'react';

export const Instagram: React.FC = () => {
    return (
        <section className="bg-gradient-to-br from-brand-pink-soft/20 via-brand-cream to-brand-pink-soft/15 py-20 md:py-28">
            <div className="container mx-auto px-6">
                <div className="text-center max-w-3xl mx-auto">
                    <h2 className="text-3xl md:text-4xl font-bold text-brand-sage-dark">Dans les coulisses <span className="text-brand-pink-main">du cabinet</span></h2>
                    <p className="mt-4 text-lg text-brand-sage-gray">
                        Suivez mon actualité et découvrez des conseils pratiques sur Instagram.
                    </p>
                </div>
                <div className="mt-12">
                    {/* Code du configurateur des widgets de l'agence (client « cigale-conseil »), sans retouche ;
                        remplace Elfsight depuis le 3 déc. 2026 : une rangée de 6 sur ordinateur, 2 de 3 sur téléphone. */}
                    {/* @ts-ignore */}
                    <social-feed-widget
                        slug="cigale-conseil"
                        platform="instagram"
                        template="mosaique"
                        columns="6"
                        max-posts="6"
                        post-click="popup"
                    ></social-feed-widget>
                </div>
            </div>
        </section>
    );
};
