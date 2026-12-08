
import Link from 'next/link';
import React from 'react';
import { Linkedin, Instagram } from 'lucide-react';
import { LOGO_BLANC } from '../lib/images-figees';

interface FooterProps {
    openModal: () => void;
}

export const Footer: React.FC<FooterProps> = ({ openModal }) => {
    return (
        <footer className="bg-brand-sage-dark text-brand-cream">
            <div className="container mx-auto px-6 py-12">
                <div className="grid md:grid-cols-3 gap-8 text-center md:text-left">
                    <div>
                        {/* eslint-disable-next-line @next/next/no-img-element */}
                        <img
                            src={LOGO_BLANC.src}
                            srcSet={LOGO_BLANC.srcSet}
                            alt="Cigale Conseil Logo"
                            width={200}
                            height={56}
                            loading="lazy"
                            decoding="async"
                            className="h-14 w-auto mx-auto md:mx-0"
                            style={{ color: 'transparent' }}
                        />
                        <p className="mt-4 text-sm text-brand-sage-light">
                            e.perez@cigaleconseil.fr<br />
                            215 rue du comté de Melgueil, 34000 Montpellier<br />
                            SIREN 945 022 846
                        </p>
                    </div>
                    <div>
                        <h4 className="font-bold mb-4">Navigation</h4>
                        <ul className="space-y-2 text-sm">
                            <li><Link href="/#a-propos" className="text-brand-sage-light hover:text-white">À propos</Link></li>
                            <li><Link href="/services" className="text-brand-sage-light hover:text-white">Services</Link></li>
                            <li><Link href="/#contact" className="text-brand-sage-light hover:text-white">Contact</Link></li>
                        </ul>
                    </div>
                    <div>
                        <h4 className="font-bold mb-4">Suivez-moi</h4>
                        <div className="flex justify-center md:justify-start space-x-4">
                            <a href="https://www.instagram.com/cigaleconseil/" target="_blank" rel="noopener noreferrer" aria-label="Instagram Cigale Conseil" className="text-brand-sage-light hover:text-white"><Instagram /></a>
                            <a href="https://www.linkedin.com/in/eva-perez-a62b6a138/" target="_blank" rel="noopener noreferrer" aria-label="LinkedIn Eva Perez" className="text-brand-sage-light hover:text-white"><Linkedin /></a>
                        </div>
                    </div>
                </div>
                <div className="border-t border-brand-sage-medium mt-8 pt-6 text-center text-sm text-brand-sage-gray">
                    <p>© {new Date().getFullYear()} Cigale Conseil. Tous droits réservés.</p>
                    <p className="mt-2">Cabinet d'expertise comptable inscrit à l'Ordre des experts-comptables d'Occitanie.</p>
                    <p className="mt-2">
                        <button onClick={openModal} className="hover:text-white underline">Mentions légales & Politique de confidentialité</button>
                    </p>
                </div>
            </div>
        </footer>
    );
};
