'use client'

import SectionWrapper from "@/app/_components/SectionWrapper";
import H2 from "@/app/_components/H2";
import {Image} from "@nextui-org/image";
import PredHeader from "@/app/_components/PredHeader";
import {FaCheckCircle} from "react-icons/fa";
import {Button} from "@nextui-org/react";
import {plusJakartaSansFont} from "@/app/lib/fonts";
import {useState} from "react";

export default function Tabs() {
    const [tab, setTab] = useState<number>(0);
    return (
        <>
            <SectionWrapper className="flex flex-col gap-16 mb-28 overflow-hidden">
                <div className="flex flex-col items-center">
                    <PredHeader text="VIZIUNEA NOASTRĂ"/>
                    <H2 className="mt-4 text-center">
                        DonorAuto îți oferă
                    </H2>
                    <div className="flex gap-1 sm:gap-7 rounded-full bg-[#252525] p-2 sm:p-[10px] mt-8">
                        <Button
                            radius="full"
                            className={`${tab === 0 ? 'bg-primary' : 'bg-black'} sm:font-semibold text-xs sm:text-[24px] py-4 sm:py-6 w-max px-3 sm:px-5`}
                            onClick={() => setTab(0)}
                        >
                            Tractare Auto
                        </Button>
                        <Button
                            radius="full"
                            className={`${tab === 1 ? 'bg-primary' : 'bg-black'} sm:font-semibold text-xs sm:text-[24px] py-4 sm:py-6 w-max px-3 sm:px-5`}
                            onClick={() => setTab(1)}
                        >
                            Asigurari auto
                        </Button>
                        <Button
                            radius="full"
                            className={`${tab === 2 ? 'bg-primary' : 'bg-black'} sm:font-semibold text-xs sm:text-[24px] py-4 sm:py-6 w-max px-3 sm:px-5`}
                            onClick={() => setTab(2)}
                        >
                            Chirie Auto
                        </Button>
                    </div>
                </div>
                {tab === 0 && (
                    <div className="flex flex-col md:flex-row gap-12 lg:gap-20">
                        <div className="flex-col md:w-[48%]">
                            <PredHeader text="Tractari"/>
                            <H2 className="mt-4">
                                TRACTĂRI AUTO NON-STOP PE TOT TERITORIU ȚĂRII
                            </H2>
                            <p className={`${plusJakartaSansFont.className} font-medium mt-4`}>
                                Atunci când ai probleme cu mașină – fie că este o defecțiune, fie că este un accident
                                rutier, timpul este esențial. Știm că ai nevoie de o soluție prompta și eficientă, din
                                partea unui specialișt. Donorauto este disponibil la orice oră, în orice zi a săptămânii
                                – exact atunci când ai tu nevoie de el.
                            </p>
                            <ul className="mt-8 leading-[40px] font-medium ml-2">
                                <li className="flex gap-3 items-center">
                                    <FaCheckCircle size={20} className="text-primary"/>
                                    Motocicletă - 150 lei
                                </li>
                                <li className="flex gap-3 items-center">
                                    <FaCheckCircle size={20} className="text-primary"/>
                                    Hatchback - 300 lei
                                </li>
                                <li className="flex gap-3 items-center">
                                    <FaCheckCircle size={20} className="text-primary"/>
                                    Sedan - 350 lei
                                </li>
                            </ul>
                        </div>
                        <div className="rounded-default max-w-[45%] overflow-hidden">
                            <video className="w-full" src="/about_0.mp4" autoPlay controls></video>
                        </div>
                    </div>
                )}
                {tab === 1 && (
                    <div className="flex flex-col md:flex-row gap-12 lg:gap-20">
                        <div className="flex-col md:w-[48%]">
                            <PredHeader text="Asigurare"/>
                            <H2 className="mt-4">
                                Toate tipurile de asigurări la Donor Auto
                            </H2>
                            <p className={`${plusJakartaSansFont.className} font-medium mt-4`}>
                                La Donor Auto găsești soluții complete pentru orice tip de asigurare: RCA, CASCO,
                                asigurări de viață, medicale sau de călătorie. Echipa noastră îți oferă consiliere
                                profesională pentru a alege cea mai bună protecție, asigurându-ți liniștea și siguranța
                                în orice situație. Profitați de servicii rapide și oferte adaptate nevoilor tale!
                            </p>
                            <ul className="mt-16 leading-[40px] font-medium ml-2">
                                <li className="flex gap-3 items-center">
                                    <FaCheckCircle size={20} className="text-primary"/>
                                    Protecție de încredere
                                </li>
                                <li className="flex gap-3 items-center">
                                    <FaCheckCircle size={20} className="text-primary"/>
                                    Siguranța ta contează
                                </li>
                                <li className="flex gap-3 items-center">
                                    <FaCheckCircle size={20} className="text-primary"/>
                                    Economie și avantaje
                                </li>
                            </ul>
                        </div>
                        <div className="max-w-[45%] w-full">
                            <Image className="rounded-default" src="/insurance-background.png" alt="car service"/>
                        </div>
                    </div>
                )}
                {tab === 2 && (
                    <div className="flex flex-col md:flex-row gap-12 lg:gap-20">
                        <div className="flex-col md:w-[48%]">
                            <PredHeader text="Chirie Auto"/>
                            <H2 className="mt-4">
                                Cea mai buna chirie auto in Chisinau!
                            </H2>
                            <p className={`${plusJakartaSansFont.className} font-medium mt-4`}>
                                Alege confortul și siguranța cu cele mai avantajoase oferte de chirie auto în Chișinău!
                                Flota noastră variată de mașini moderne este pregătită să satisfacă toate nevoile tale,
                                fie pentru călătorii de afaceri, vacanțe sau utilizare zilnică. Rezervări rapide,
                                prețuri competitive și servicii de încredere – totul pentru o experiență fără griji!
                            </p>
                            <ul className="mt-16 leading-[40px] font-medium ml-2">
                                <li className="flex gap-3 items-center">
                                    <FaCheckCircle size={20} className="text-primary"/>
                                    Obțineți exact mașina pe care ați rezervat-o online
                                </li>
                                <li className="flex gap-3 items-center">
                                    <FaCheckCircle size={20} className="text-primary"/>
                                    Fără limită de kilometri
                                </li>
                                <li className="flex gap-3 items-center">
                                    <FaCheckCircle size={20} className="text-primary"/>
                                    Documente minime pentru a finaliza rezervarea
                                </li>
                            </ul>
                        </div>
                        <div className="max-w-[45%] w-full">
                            <Image className="rounded-default" src="/car-rent-background.png" alt="car service"/>
                        </div>
                    </div>
                )}
            </SectionWrapper>
        </>
    );
};