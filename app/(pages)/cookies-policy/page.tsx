import {Metadata} from "next";
import {seoMetaData} from "@/app/lib/seo/metadata";
import Footer from "@/app/_components/Footer";
import React from "react";
import RootNavbar from "@/app/_components/Navbar";

export const metadata: Metadata = seoMetaData?.cookie;

export default function CookiesPolicy() {
    return (
        <>
            <RootNavbar/>
            <main>
                <div className="min-h-screen text-white p-3 md:p-12">
                    <div className="max-w-3xl mx-auto p-2">
                        <h1 className="text-3xl font-bold text-gray-100 mb-6">
                            Politica privind Cookie-urile
                        </h1>
                        <p className="text-gray-300 leading-relaxed mb-4">
                            Această politică explică modul în care utilizăm cookie-urile pe
                            site-ul nostru pentru a îmbunătăți experiența utilizatorilor.
                        </p>
                        <h2 className="text-xl font-semibold text-gray-100 mb-4">
                            Ce sunt cookie-urile?
                        </h2>
                        <p className="text-gray-300 leading-relaxed mb-4">
                            Cookie-urile sunt fișiere mici de text stocate pe dispozitivul
                            dumneavoastră atunci când vizitați un site web. Acestea sunt utilizate
                            pentru a recunoaște utilizatorii și a îmbunătăți funcționalitatea
                            site-ului.
                        </p>
                        <h2 className="text-xl font-semibold text-gray-100 mb-4">
                            Tipuri de cookie-uri utilizate
                        </h2>
                        <ul className="list-disc pl-5 mb-4 text-gray-300">
                            <li>
                                Cookie-uri esențiale: Necesare pentru funcționarea site-ului.
                            </li>
                            <li>
                                Cookie-uri de analiză: Utilizate pentru a colecta date despre modul
                                în care utilizați site-ul nostru.
                            </li>
                            <li>
                                Cookie-uri de publicitate: Utilizate pentru a afișa reclame
                                relevante.
                            </li>
                        </ul>
                        <h2 className="text-xl font-semibold text-gray-100 mb-4">
                            Cum puteți controla cookie-urile?
                        </h2>
                        <p className="text-gray-300 leading-relaxed mb-4">
                            Puteți controla și gestiona cookie-urile din setările browserului
                            dumneavoastră. Dezactivarea anumitor cookie-uri poate afecta
                            funcționalitatea site-ului.
                        </p>
                        <p className="text-gray-300 leading-relaxed">
                            Pentru mai multe informații despre cookie-uri și cum să le gestionați,
                            vă rugăm să consultați documentația browserului utilizat.
                        </p>
                    </div>
                </div>
            </main>
            <Footer/>
        </>
    );
}
