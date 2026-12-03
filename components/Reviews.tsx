'use client';

import React from 'react';

export const Reviews: React.FC = () => {
    return (
        <section id="avis" className="bg-gradient-to-br from-brand-pink-soft/30 to-brand-pink-medium/20 py-20 md:py-28">
            <div className="container mx-auto px-6">
                <div className="text-center max-w-3xl mx-auto">
                    <h2 className="text-3xl md:text-4xl font-bold text-brand-sage-dark">Ce que mes clients en disent</h2>
                    <p className="mt-4 text-lg text-brand-sage-gray">
                        La confiance et la satisfaction de mes clients sont ma plus grande fierté.
                    </p>
                </div>
                <div className="mt-12">
                    {/* Code du configurateur des widgets de l'agence (client « cigale-conseil »), sans retouche ;
                        remplace Elfsight depuis le 3 déc. 2026. Couleurs du widget : on reconnaît Google. */}
                    {/* @ts-ignore */}
                    <google-reviews-widget slug="cigale-conseil"></google-reviews-widget>
                </div>
            </div>
        </section>
    );
};
