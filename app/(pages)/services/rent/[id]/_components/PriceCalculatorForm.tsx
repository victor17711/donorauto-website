"use client"

import React, {JSX, useEffect, useState} from "react";
import {Button, DatePicker, Divider, Input, Select, SelectItem, TimeInput} from "@nextui-org/react";
import {getLocalTimeZone, parseDate, parseTime, today} from "@internationalized/date";
import {I18nProvider} from "@react-aria/i18n";
import {RxArrowTopRight} from "react-icons/rx";
import {FiPhoneCall} from "react-icons/fi";
import Link from "next/link";
import {get} from "@/app/lib/utils/request";
import {InsuranceFilter, LocationFilter} from "@/app/types/filters";

type FormType = JSX.IntrinsicElements["form"];

interface Props extends FormType {
    pricePerDay: number,
    countDays: number,
    totalPrice: number,
    location: {
        start: [number | null, React.Dispatch<React.SetStateAction<number | null>>];
        end: [number | null, React.Dispatch<React.SetStateAction<number | null>>];
    };
    date: {
        start: [string | null, React.Dispatch<React.SetStateAction<string | null>>];
        end: [string | null, React.Dispatch<React.SetStateAction<string | null>>];
    };
    time: {
        start: [string | null, React.Dispatch<React.SetStateAction<string | null>>];
        end: [string | null, React.Dispatch<React.SetStateAction<string | null>>];
    };
    insurance: [number | null, React.Dispatch<React.SetStateAction<number | null>>]
}

export default function PriceCalculatorForm({pricePerDay, countDays, totalPrice, className, location, date, time, insurance, ...props}: Props) {
    const [locations, setLocations] = useState<LocationFilter[]>([]);
    const [insurances, setInsurances] = useState<InsuranceFilter[]>([]);

    const [startLocation, setStartLocation] = location.start;
    // const [endLocation, setEndLocation] = location.end;
    const [startDate, setStartDate] = date.start;
    const [endDate, setEndDate] = date.end;
    const [startTime, setStartTime] = time.start;
    // const [endTime, setEndTime] = time.end;
    const [selectedInsurance, setSelectedInsurance] = insurance;

    useEffect(() => {
        get(`/filters/calculate`)
            .then((response) => {
                if (response.success) {
                    setLocations(response.data.locations);
                    setInsurances(response.data.insurances);
                }
            });
    }, []);

    return (
        <form
            className={`flex flex-col items-center rounded-default bg-[#252525] gap-6 px-4 py-6 font-semibold ${className}`} {...props}>
            <p className="text-[34px]">
                Calculator de preţ
            </p>
            <div className="flex flex-col gap-[14px] w-full">
                <I18nProvider locale="ro-MD">
                    <DatePicker
                        variant="bordered"
                        label="Data eliberării"
                        radius="full"
                        value={startDate ? parseDate(startDate) : today(getLocalTimeZone())}
                        onChange={(value) => setStartDate(value?.toString())}
                        minValue={today(getLocalTimeZone())}
                        maxValue={endDate ? parseDate(endDate) : undefined}
                    />
                </I18nProvider>
                <I18nProvider locale="ro-MD">
                    <DatePicker
                        variant="bordered"
                        label="Data returnării"
                        value={endDate ? parseDate(endDate) : undefined}
                        onChange={(value) => setEndDate(value?.toString())}
                        radius="full"
                        minValue={startDate ? parseDate(startDate) : today(getLocalTimeZone())}
                    />
                </I18nProvider>
                <div className="flex gap-2 w-full">
                    <Select
                        variant="bordered"
                        label="Locul preluării"
                        radius="full"
                        className="w-[60%]"
                        selectedKeys={[startLocation?.toString() ?? '']}
                        onSelectionChange={(keys) => setStartLocation(parseInt(keys.currentKey ?? ''))}
                    >
                        {locations.map((item) =>
                            <SelectItem key={item.id} textValue={item.name}>
                                {item.name}
                            </SelectItem>
                        )}
                    </Select>
                    <TimeInput
                        variant="bordered"
                        label="Ora"
                        hourCycle={24}
                        className="w-[38.5%]"
                        radius="full"
                        value={startTime ? parseTime(startTime) : undefined}
                        onChange={(value) => setStartTime(value?.toString())}
                    />
                </div>
                <Select
                    variant="bordered"
                    label="Tipul asigurării"
                    radius="full"
                    selectedKeys={[selectedInsurance?.toString() ?? '']}
                    onSelectionChange={(keys) => setSelectedInsurance(parseInt(keys.currentKey ?? ''))}
                >
                    {insurances.map((item) =>
                        <SelectItem key={item.id}>
                            {item.name}
                        </SelectItem>
                    )}
                </Select>
            </div>
            <Divider className="w-[85%]"/>
            <div className="flex flex-col gap-6 w-full px-4 text-xl md:text-[22px] lg:text-[28px]">
                <div className="flex justify-between w-full">
                    Preț pe zi
                    <span>{pricePerDay} €</span>
                </div>
                <div className="flex justify-between w-full">
                    Numărul de zile
                    <span>{countDays}</span>
                </div>
                <div className="flex justify-between w-full">
                    Preț final
                    <span>{totalPrice} <span className="text-primary">€</span></span>
                </div>
            </div>
            <Divider className="w-[85%]"/>
            <div className="flex gap-2 w-full">
                <Input
                    variant="bordered"
                    label="Nume Prenume"
                    radius="full"
                    className="w-[50%]"
                />
                <Input
                    variant="bordered"
                    label="Telefon"
                    type="number"
                    radius="full"
                    className="w-[50%]"
                />
            </div>
            <Input
                variant="bordered"
                label="Vârsta șoferului"
                type="number"
                radius="full"
                className="w-[70%]"
            />
            <div className="flex items-center gap-3">
                <Link href="tel:+373 206-214-2298">
                    <Button
                        radius="full"
                        className="bg-primary lg:px-10 text-[24px]"
                        endContent={<RxArrowTopRight/>}
                    >
                        Rezervă
                    </Button>
                </Link>
                <span>sau</span>
                <Link href="tel:+373 206-214-2298">
                    <Button
                        radius="full"
                        className="bg-primary"
                        isIconOnly
                    >
                        <FiPhoneCall size={24}/>
                    </Button>
                </Link>
            </div>
        </form>
    );
};