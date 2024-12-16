"use client"

import React, {JSX, useEffect, useState} from "react";
import {Button, DatePicker, Divider, Input, Select, SelectItem, TimeInput} from "@nextui-org/react";
import {getLocalTimeZone, parseDate, parseTime, today} from "@internationalized/date";
import {I18nProvider} from "@react-aria/i18n";
import {RxArrowTopRight} from "react-icons/rx";
import {FiPhoneCall} from "react-icons/fi";
import Link from "next/link";
import {get, post} from "@/app/lib/utils/request";
import {InsuranceFilter, LocationFilter} from "@/app/types/filters";

type FormType = JSX.IntrinsicElements["form"];

interface Props extends FormType {
    id: string,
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

export default function PriceCalculatorForm({
                                                id,
                                                pricePerDay,
                                                countDays,
                                                totalPrice,
                                                className,
                                                location,
                                                date,
                                                time,
                                                insurance,
                                                ...props
                                            }: Props) {
    const [locations, setLocations] = useState<LocationFilter[]>([]);
    const [insurances, setInsurances] = useState<InsuranceFilter[]>([]);

    const [startLocation, setStartLocation] = location.start;
    const [startDate, setStartDate] = date.start;
    const [endDate, setEndDate] = date.end;
    const [startTime, setStartTime] = time.start;
    const [endTime, setEndTime] = time.end;
    const [selectedInsurance, setSelectedInsurance] = insurance;

    const [name, setName] = useState<string>('');
    const [phone, setPhone] = useState<string>('');
    const [years, setYears] = useState<string>('');

    const onSubmit = () => {
        if(!name || !phone || !years) {
            alert('Toate câmpurile sunt obligatorii');
            return;
        }
        const formData = new FormData();
        formData.append('full_name', name);
        formData.append('phone', phone);
        formData.append('years', years);
        formData.append('count_days', countDays.toString());
        formData.append('total_price', totalPrice.toString());
        formData.append('start_location', startLocation ? startLocation.toString() : '');
        formData.append('start_date', startDate ? startDate.toString() : '');
        formData.append('end_date', endDate ? endDate.toString() : '');
        formData.append('start_time', startTime ? startTime.toString() : '');
        formData.append('end_time', endTime ? endTime.toString() : '');
        formData.append('selected_insurance', selectedInsurance ? selectedInsurance.toString() : '');
        formData.append('car', id);

        post('/order/rent', formData)
            .then((response) => {
                if (response.success) {
                    setName('');
                    setPhone('');
                    setYears('');
                } else {
                    alert('Eroare la trimiterea formei');
                }
            })
    }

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
                    <div className="flex gap-2 w-full">
                        <DatePicker
                            className="w-[60%]"
                            variant="bordered"
                            label="Data eliberării"
                            radius="full"
                            value={startDate ? parseDate(startDate) : undefined}
                            onChange={(value) => setStartDate(value?.toString())}
                            minValue={today(getLocalTimeZone())}
                            maxValue={endDate ? parseDate(endDate) : undefined}
                        />
                        <TimeInput
                            variant="bordered"
                            label="Ora eliberării"
                            hourCycle={24}
                            className="w-[38.5%]"
                            radius="full"
                            value={startTime ? parseTime(startTime) : undefined}
                            onChange={(value) => setStartTime(value?.toString())}
                        />
                    </div>
                </I18nProvider>
                <I18nProvider locale="ro-MD">
                    <div className="flex gap-2 w-full">
                        <DatePicker
                            className="w-[60%]"
                            variant="bordered"
                            label="Data returnării"
                            value={endDate ? parseDate(endDate) : undefined}
                            onChange={(value) => setEndDate(value?.toString())}
                            radius="full"
                            minValue={startDate ? parseDate(startDate) : today(getLocalTimeZone())}
                        />
                        <TimeInput
                            variant="bordered"
                            label="Ora returnării"
                            hourCycle={24}
                            className="w-[38.5%]"
                            radius="full"
                            value={endTime ? parseTime(endTime) : undefined}
                            onChange={(value) => setEndTime(value?.toString())}
                        />
                    </div>
                </I18nProvider>
                <div className="flex gap-2 w-full">
                    <Select
                        variant="bordered"
                        label="Locul preluării"
                        radius="full"
                        className="w-full"
                        selectedKeys={[startLocation?.toString() ?? '']}
                        onSelectionChange={(keys) => setStartLocation(parseInt(keys.currentKey ?? ''))}
                    >
                        {locations.map((item) =>
                            <SelectItem key={item.id} textValue={item.name}>
                                {item.name}
                            </SelectItem>
                        )}
                    </Select>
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
                    value={name}
                    radius="full"
                    className="w-[50%]"
                    onChange={(value) => setName(value.target.value?.toString())}
                />
                <Input
                    variant="bordered"
                    label="Telefon"
                    type="phone"
                    radius="full"
                    value={phone}
                    className="w-[50%]"
                    onChange={(value) => setPhone(value.target.value?.toString())}
                />
            </div>
            <Input
                variant="bordered"
                label="Vârsta șoferului"
                type="number"
                radius="full"
                className="w-[70%]"
                value={years}
                onChange={(value) => setYears(value.target.value?.toString())}
            />
            <div className="flex items-center gap-3">
                <Button
                    onClick={onSubmit}
                    radius="full"
                    className="bg-primary lg:px-10 text-[24px]"
                    endContent={<RxArrowTopRight/>}
                >
                    Rezervă
                </Button>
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