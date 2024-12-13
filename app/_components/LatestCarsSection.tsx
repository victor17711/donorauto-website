"use client"

import {CarCardProps} from "@/app/types";
import PredHeader from "@/app/_components/PredHeader";
import H2 from "@/app/_components/H2";
import {Button} from "@nextui-org/react";
import CarCardsList from "@/app/_components/CarCardsList";
import SectionWrapper from "@/app/_components/SectionWrapper";
import {useEffect, useState} from "react";
import {Link} from "@nextui-org/link";
import {get} from "@/app/lib/utils/request";
import {CarItemResponse} from "@/app/types/cars";
import {useSessionStorageValue} from "@/app/lib/utils/session";

const carTypeArr = ["Toate", "Populare", "Noi"] as const;

type carType = typeof carTypeArr[number];

export default function LatestCarsSection() {
    const [carType, setCarType] = useState<carType>("Toate");
    const [cars, setCars] = useState<CarCardProps[]>([]);

    const startLocation = useSessionStorageValue<number | null>('startLocation', null);
    const endLocation = useSessionStorageValue<number | null>('endLocation', null);
    const startDate = useSessionStorageValue<string | null>('startDate', null);
    const endDate = useSessionStorageValue<string | null>('endDate', null);
    const startTime = useSessionStorageValue<string | null>('startTime', null);
    const endTime = useSessionStorageValue<string | null>('endTime', null);
    const insurance = useSessionStorageValue<string | null>('insurance', null);

    useEffect(() => {
        let type = '';
        if (carType === 'Populare') {
            type = 'popular';
        } else if (carType === 'Noi') {
            type = 'new';
        }

        get(`/cars/${type}?&location[start]=${startLocation ?? ''}&location[end]=${endLocation ?? ''}&date[start]=${startDate ?? ''}&date[end]=${endDate ?? ''}&time[start]=${startTime ?? ''}&time[end]=${endTime ?? ''}&insurance=${insurance ?? ''}`)
            .then((response) => {
            if (response.success) {
                setCars(response.data.map((car: CarItemResponse) => ({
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
                    })
                ));
            }
        })
    }, [carType]);

    return (
        <SectionWrapper extended className="flex flex-col gap-9 mb-32">
            <div className="flex gap-5 flex-col md:flex-row justify-between items-center">
                <div className="flex flex-col gap-7">
                    <PredHeader text={"Descoperă Noile Noastre"}/>
                    <H2>Mașini Disponibile pentru închiriere</H2>
                    <p className="text-[#808080]">
                        Închiriază mașina perfectă pentru nevoile tale! Oferim vehicule moderne, fiabile și la prețuri
                        accesibile. Alege confortul și siguranța cu Donor Auto.
                    </p>
                </div>
                <div className="flex gap-3 sm:gap-5">
                    {carTypeArr.map((type) =>
                        <Button
                            key={type}
                            radius="full"
                            size="lg"
                            onClick={() => setCarType(type)}
                            className={`${carType === type ? "bg-primary text-white" : "bg-white text-primary"} text-base font-medium border-secondary border-1`}
                        >
                            {type}
                        </Button>
                    )}
                </div>
            </div>
            <CarCardsList items={cars}/>
            <Button
                radius="full"
                size="lg"
                as={Link}
                href="/services/rent"
                className={`bg-white text-secondary text-base font-medium border-secondary border-1 self-center mt-12`}
            >
                Toate Maşinile
            </Button>
        </SectionWrapper>
    );
};