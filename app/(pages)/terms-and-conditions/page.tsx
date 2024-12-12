import {Metadata} from "next";
import {seoMetaData} from "@/app/lib/seo/metadata";
import Footer from "@/app/_components/Footer";
import React from "react";
import RootNavbar from "@/app/_components/Navbar";

export const metadata: Metadata = seoMetaData?.terms;

export default function TermsAndConditions() {
    return (
        <>
            <RootNavbar/>
            <main>
                <div className="min-h-screen text-white p-3 md:p-12">
                    <div className="max-w-3xl mx-auto p-2">
                        <h1 className="text-3xl font-bold text-gray-100 mb-6">
                            Termeni și Condiții
                        </h1>
                        <p className="text-gray-300 leading-relaxed mb-4">
                            Bine ați venit pe site-ul nostru! Prin utilizarea acestui site, sunteți
                            de acord să respectați următorii termeni și condiții. Vă rugăm să
                            citiți cu atenție aceste reguli înainte de a utiliza site-ul nostru.
                        </p>
                        <h2 className="text-xl font-semibold text-gray-100 mb-4">
                            Drepturi de autor
                        </h2>
                        <p className="text-gray-300 leading-relaxed mb-4">
                            Toate materialele de pe acest site, inclusiv textul, grafica,
                            imaginile și alte informații, sunt protejate de drepturile de autor.
                            Nu aveți permisiunea să reproduceți, distribuiți sau să utilizați
                            materialele fără consimțământul nostru.
                        </p>
                        <h2 className="text-xl font-semibold text-gray-100 mb-4">
                            Limitarea responsabilității
                        </h2>
                        <p className="text-gray-300 leading-relaxed mb-4">
                            Nu garantăm că site-ul nostru va funcționa fără întreruperi sau erori.
                            Nu suntem responsabili pentru pierderile sau daunele care pot apărea
                            din utilizarea acestui site.
                        </p>
                        <h2 className="text-xl font-semibold text-gray-100 mb-4">Modificări</h2>
                        <p className="text-gray-300 leading-relaxed">
                            Ne rezervăm dreptul de a modifica acești termeni și condiții în orice
                            moment. Vă recomandăm să verificați periodic această pagină pentru
                            actualizări.
                        </p>
                    </div>
                </div>
            </main>
            <Footer/>
        </>
    );
}
