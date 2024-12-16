'use client'
import SectionWrapper from "@/app/_components/SectionWrapper";
import HeaderWithBackground from "@/app/_components/HeaderWithBackground";
import {Divider} from "@nextui-org/react";
import {Image} from "@nextui-org/image";
import PriceCalculatorForm from "@/app/(pages)/services/rent/[id]/_components/PriceCalculatorForm";
import ImageSlider from "@/app/_components/ImageSlider";
import PredHeader from "@/app/_components/PredHeader";
import H2 from "@/app/_components/H2";
import {FaCheckCircle} from "react-icons/fa";
import {plusJakartaSansFont} from "@/app/lib/fonts";
import {get} from "@/app/lib/utils/request";
import {CarItemResponse} from "@/app/types/cars";
import {carDetailsCard} from "@/app/(pages)/services/rent/const";
import CarCardsList from "@/app/_components/CarCardsList";
import {useSessionStorage} from "@/app/lib/utils/session";
import React, {useEffect, useState} from "react";
import {CarCardProps} from "@/app/types";

export default function CarPage(props: { id: string }) {
    const id = props.id;
    const [car, setCar] = useState<CarItemResponse | undefined>();
    const [recommendedCars, setRecommendedCars] = useState<CarCardProps[]>([]);

    const [startLocation, setStartLocation] = useSessionStorage<number | null>('startLocation', null);
    const [endLocation, setEndLocation] = useSessionStorage<number | null>('endLocation', null);
    const [startDate, setStartDate] = useSessionStorage<string | null>('startDate', null);
    const [endDate, setEndDate] = useSessionStorage<string | null>('endDate', null);
    const [startTime, setStartTime] = useSessionStorage<string | null>('startTime', null);
    const [endTime, setEndTime] = useSessionStorage<string | null>('endTime', null);
    const [insurance, setInsurance] = useSessionStorage<string | null>('insurance', null);

    const propsCalculator = {
        id,
        location: {
            start: [startLocation, setStartLocation] as [number | null, React.Dispatch<React.SetStateAction<number | null>>],
            end: [endLocation, setEndLocation] as [number | null, React.Dispatch<React.SetStateAction<number | null>>],
        },
        date: {
            start: [startDate, setStartDate] as [string | null, React.Dispatch<React.SetStateAction<string | null>>],
            end: [endDate, setEndDate] as [string | null, React.Dispatch<React.SetStateAction<string | null>>],
        },
        time: {
            start: [startTime, setStartTime] as [string | null, React.Dispatch<React.SetStateAction<string | null>>],
            end: [endTime, setEndTime] as [string | null, React.Dispatch<React.SetStateAction<string | null>>],
        },
        insurance: [insurance, setInsurance] as [number | null, React.Dispatch<React.SetStateAction<number | null>>],
    }

    useEffect(() => {
        get(`/cars/${id}/?&location[start]=${startLocation ?? ''}&location[end]=${endLocation ?? ''}&date[start]=${startDate ?? ''}&date[end]=${endDate ?? ''}&time[start]=${startTime ?? ''}&time[end]=${endTime ?? ''}&insurance=${insurance ?? ''}`)
            .then((response) => {
                if (response.success) {
                    setCar(response.data);
                }
            });

        get(`/cars/recommended/${id}/?&location[start]=${startLocation ?? ''}&location[end]=${endLocation ?? ''}&date[start]=${startDate ?? ''}&date[end]=${endDate ?? ''}&time[start]=${startTime ?? ''}&time[end]=${endTime ?? ''}&insurance=${insurance ?? ''}`)
            .then((response) => {
            if (response.success) {
                setRecommendedCars(response.data.map((car: CarItemResponse) => ({
                    id: car.id,
                    price: car.price_default,
                    image: car.preview_image,
                    year: car.year,
                    brand: car.brand,
                    model: car.model,
                    fuelCapacity: car.fuel_type,
                    transmission: car.transmission,
                    seats: car.seats,
                    tag: car.tag
                })))
            }
        });
    }, [startLocation, endLocation, startDate, endDate, startTime, endTime, id, insurance]);

    if (!car) {
        return (
            <div className="container flex-grow flex items-center justify-center py-20" role="status">
                <svg aria-hidden="true"
                     className="w-12 h-12 text-gray-200 animate-spin dark:text-gray-600 fill-blue-600"
                     viewBox="0 0 100 101" fill="none" xmlns="http://www.w3.org/2000/svg">
                    <path
                        d="M100 50.5908C100 78.2051 77.6142 100.591 50 100.591C22.3858 100.591 0 78.2051 0 50.5908C0 22.9766 22.3858 0.59082 50 0.59082C77.6142 0.59082 100 22.9766 100 50.5908ZM9.08144 50.5908C9.08144 73.1895 27.4013 91.5094 50 91.5094C72.5987 91.5094 90.9186 73.1895 90.9186 50.5908C90.9186 27.9921 72.5987 9.67226 50 9.67226C27.4013 9.67226 9.08144 27.9921 9.08144 50.5908Z"
                        fill="#cb1c13"/>
                    <path
                        d="M93.9676 39.0409C96.393 38.4038 97.8624 35.9116 97.0079 33.5539C95.2932 28.8227 92.871 24.3692 89.8167 20.348C85.8452 15.1192 80.8826 10.7238 75.2124 7.41289C69.5422 4.10194 63.2754 1.94025 56.7698 1.05124C51.7666 0.367541 46.6976 0.446843 41.7345 1.27873C39.2613 1.69328 37.813 4.19778 38.4501 6.62326C39.0873 9.04874 41.5694 10.4717 44.0505 10.1071C47.8511 9.54855 51.7191 9.52689 55.5402 10.0491C60.8642 10.7766 65.9928 12.5457 70.6331 15.2552C75.2735 17.9648 79.3347 21.5619 82.5849 25.841C84.9175 28.9121 86.7997 32.2913 88.1811 35.8758C89.083 38.2158 91.5421 39.6781 93.9676 39.0409Z"
                        fill="#3d3d3d"/>
                </svg>
                <span className="sr-only">Loading...</span>
            </div>
        );
    }

    return (
        <>
            <SectionWrapper className="mt-10 mb-24">
                <HeaderWithBackground background="bg-[url(/insurance-background.png)]">
                    {car.brand} {car.model} {car.year}
                </HeaderWithBackground>
                <ImageSlider images={car.images ?? []} className="md:hidden mt-8"/>
                <div className="flex flex-col md:flex-row gap-8 md:gap-[5%] mt-8 md:mt-16">
                    <div className="md:w-[35%]">
                        <div
                            className="flex flex-col rounded-default p-5 lg:pl-[30px] lg:pr-[50px] lg:pb-[38px] lg:pt-[30px] bg-[#252525] gap-8">
                            <p className="font-medium text-[42px] ml-12 mb-[-25px]">
                                {car.price_default} € <span
                                className={`${plusJakartaSansFont.className} text-[#A9A9A9] text-[24px]`}>/ZI</span>
                            </p>
                            <Divider/>
                            <ul className="flex flex-col gap-6 ml-2">
                                {carDetailsCard.map(item =>
                                    <li key={item.title} className="flex items-center justify-between">
                                        <div className="flex items-center gap-2">
                                            <Image radius="none" src={item.icon} alt={item.title}
                                                   className="h-[30px] w-[30px]"/>
                                            {item.title}
                                        </div>
                                        {typeof car[item.key] === "boolean"
                                            ? car[item.key] ? "Da" : "Nu"
                                            : car[item.key]}
                                    </li>
                                )}
                            </ul>
                            <Divider/>
                        </div>
                        <PriceCalculatorForm
                            totalPrice={parseFloat(car.price_default?.toString() ?? '')}
                            pricePerDay={parseFloat(car.price_per_day?.toString() ?? '')}
                            countDays={parseFloat(car.total_days?.toString() ?? '')}
                                             className="mt-8 md:mt-16 w-full"
                                             {...propsCalculator}
                        />
                    </div>
                    <div className="flex flex-col gap-8 md:w-[60%]">
                        <ImageSlider images={car.images ?? []} className="hidden md:block max-w-[700px] self-center"/>
                        <div
                            className="flex flex-col sm:flex-row gap-3 rounded-default justify-between border-1 border-[#151515] p-6 lg:pr-20">
                            <div className="flex gap-4">
                                <Image src="/icon-speed-limit.png" alt="speed limit"
                                       className="min-h-12 min-w-12 max-w-12 max-h-12"/>
                                <div className="flex flex-col gap-2">
                                    <span className="font-semibold text-xl">Fără limite</span>
                                    <span className="text-sm text-[#CECECE]">Libertatea de mișcare</span>
                                </div>
                            </div>
                            <div className="flex gap-4">
                                <Image src="/icon-lock.png" alt="speed limit"
                                       className="min-h-12 min-w-12 max-w-12 max-h-12"/>
                                <div className="flex flex-col gap-2">
                                    <span className="font-semibold text-xl">Comfort și siguranță</span>
                                    <span className="text-sm text-[#CECECE]">Comoditate și încredere în deplasare</span>
                                </div>
                            </div>
                        </div>
                        <div className="flex flex-col gap-4 xl:pr-40 2xl:pr-60">
                            <PredHeader text={"INFORMAȚIE GENERALĂ"}/>
                            <H2>
                                Serviciul nostru auto
                            </H2>
                            <div className={`${plusJakartaSansFont.className} font-medium leading-[24px]`}
                                 dangerouslySetInnerHTML={{__html: car.description}}>
                            </div>
                            <ul className="leading-[40px] font-medium ml-2">
                                <li className="flex gap-3 items-center">
                                    <FaCheckCircle size={20} className="text-primary"/>
                                    Prețuri flexibile și fără taxe ascunse
                                </li>
                                <li className="flex gap-3 items-center">
                                    <FaCheckCircle size={20} className="text-primary"/>
                                    Retur fără griji
                                </li>
                                <li className="flex gap-3 items-center">
                                    <FaCheckCircle size={20} className="text-primary"/>
                                    Asistență rutieră 24/7
                                </li>
                            </ul>
                        </div>
                        {
                            (car.features ?? []).length > 0 &&
                            (
                                <div className="flex flex-col gap-6 mt-10">
                                    <PredHeader text={"FACILITĂȚI"}/>
                                    <ul className="flex flex-wrap items-start gap-6 ml-2">
                                        {(car.features ?? []).map(item =>
                                            <li key={item} className="flex gap-2 items-center">
                                                <FaCheckCircle size={20} className="text-primary"/>
                                                {item}
                                            </li>
                                        )}
                                    </ul>
                                </div>
                            )
                        }
                        {recommendedCars && (
                            <div className="flex flex-col gap-[50px] mt-10">
                                <H2 className="!text-left">
                                    Vedeți și...
                                </H2>
                                <CarCardsList items={recommendedCars}/>
                            </div>
                        )}
                    </div>
                </div>
            </SectionWrapper>
        </>
    );
};