"use client"

import SectionWrapper from "@/app/_components/SectionWrapper";
import {DatePicker, Divider, Select, SelectItem, Slider, SliderValue, TimeInput} from "@nextui-org/react";
import {IoIosArrowDown} from "react-icons/io";
import {getLocalTimeZone, parseDate, parseTime, today} from "@internationalized/date";
import {I18nProvider} from "@react-aria/i18n";
import {useEffect, useRef, useState} from "react";
import {Image} from "@nextui-org/image";
import CarCardsList from "@/app/_components/CarCardsList";
import {CarCardProps} from "@/app/types";
import {plusJakartaSansFont} from "@/app/lib/fonts";
import {get} from "@/app/lib/utils/request";
import {CarItemResponse} from "@/app/types/cars";
import {BrandFilter, LocationFilter, SeatFilter} from "@/app/types/filters";
import {debounce} from "lodash";
import {useSessionStorage, useSessionStorageValue} from "@/app/lib/utils/session";

const MAX_PRICE = 3000;

export default function RentPage() {
    const [cars, setCars] = useState<{ new: CarCardProps[], popular: CarCardProps[], other: CarCardProps[] }>();
    const [maxPrice, setMaxPrice] = useState<SliderValue>(MAX_PRICE / 2);

    const [rentLocations, setRentLocations] = useState<LocationFilter[]>([]);
    const [startLocation, setStartLocation] = useSessionStorage<number | null>('startLocation', null);
    const [endLocation, setEndLocation] = useSessionStorage<number | null>('endLocation', null);
    const [startDate, setStartDate] = useSessionStorage<string | null>('startDate', null);
    const [endDate, setEndDate] = useSessionStorage<string | null>('endDate', null);
    const [startTime, setStartTime] = useSessionStorage<string | null>('startTime', null);
    const [endTime, setEndTime] = useSessionStorage<string | null>('endTime', null);
    const insurance = useSessionStorageValue<string | null>('insurance', null);

    const [brandFilters, setBrandFilters] = useState<BrandFilter[]>([]);
    const [seatsFilter, setSeatsFilter] = useState<SeatFilter[]>([]);
    const [brand, setBrand] = useState<number | undefined>();
    const [model, setModel] = useState<number | undefined>();
    const [seat, setSeat] = useState<number | undefined>();

    const [hydrated, setHydrated] = useState(false);

    useEffect(() => {
        setHydrated(true);

        get(`/filters`).then((response) => {
            if (response.success) {
                const filters = response.data;
                setBrandFilters(filters.brands);
                setSeatsFilter(filters.seats);
                setRentLocations(filters.locations);
            }
        })
    }, []);

    const fetchCarsDebounced = useRef(
        debounce((filters) => {
            get(`/cars/group?&brand_id=${filters.brand ?? ''}&model_id=${filters.model ?? ''}&seat_id=${filters.seat ?? ''}&location[start]=${filters.startLocation ?? ''}&location[end]=${filters.endLocation ?? ''}&date[start]=${filters.startDate ?? ''}&date[end]=${filters.endDate ?? ''}&time[start]=${filters.startTime ?? ''}&time[end]=${filters.endTime ?? ''}&range[max]=${filters.maxPrice}&insurance=${insurance ?? ''}`)
                .then((response) => {
                    if (response.success) {
                        const cars = {
                            other: response.data.other.map((car: CarItemResponse) => ({
                                id: car.id,
                                price: car.price_default,
                                image: car.preview_image,
                                year: car.year,
                                brand: car.brand,
                                model: car.model,
                                fuelCapacity: car.fuel_type,
                                transmission: car.transmission,
                                seats: car.seats,
                                tag: car.tag,
                            })),
                            new: response.data.new.map((car: CarItemResponse) => ({
                                id: car.id,
                                price: car.price_default,
                                image: car.preview_image,
                                year: car.year,
                                brand: car.brand,
                                model: car.model,
                                fuelCapacity: car.fuel_type,
                                transmission: car.transmission,
                                seats: car.seats,
                                tag: car.tag,
                            })),
                            popular: response.data.popular.map((car: CarItemResponse) => ({
                                id: car.id,
                                price: car.price_default,
                                image: car.preview_image,
                                year: car.year,
                                brand: car.brand,
                                model: car.model,
                                fuelCapacity: car.fuel_type,
                                transmission: car.transmission,
                                seats: car.seats,
                                tag: car.tag,
                            }))
                        };
                        setCars(cars);
                    }
                });
        }, 300)
    );

    // const dispatch = useDispatch();

    useEffect(() => {
        const filters = {
            maxPrice,
            brand,
            model,
            seat,
            startLocation,
            endLocation,
            startDate,
            endDate,
            startTime,
            endTime,
        };

        fetchCarsDebounced.current(filters);
    }, [maxPrice, brand, model, seat, startLocation, endLocation, startDate, endDate, startTime, endTime]);

    if (!hydrated) {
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
            <SectionWrapper>
                <form className={`${plusJakartaSansFont.className} min-h-[360px] rounded-default bg-primary p-4 sm:p-6 md:p-8 flex justify-between 
   flex-col lg:flex-row gap-5 bg-[url(/rectangles-background-1.svg)] sm:bg-[url(/rent-card-background.png)] bg-no-repeat`}
                >
                    <div className="flex flex-col gap-5 md:w-[40%] lg:w-[21%]">
                        <h2 className="font-semibold leading-[48px] text-[30px]">
                            Chirie auto Chișinău
                        </h2>
                        <p className="font-medium leading-[24px]">
                            Documente minime pentru a finaliza rezervarea, fără limită de kilometri, fără plăți în plus
                            sau taxe ascunse
                        </p>
                        {/*<Button*/}
                        {/*    type="submit"*/}
                        {/*    radius="full"*/}
                        {/*    size="lg"*/}
                        {/*    className="bg-white w-[120px] text-primary font-semibold"*/}
                        {/*>*/}
                        {/*    Rental Car*/}
                        {/*</Button>*/}
                    </div>
                    <div className="flex flex-col gap-[14px]">
                        <div
                            className="bg-black/70 rounded-default px-4 md:px-8 lg:px-12 py-4 lg:py-6 flex flex-col justify-between gap-[16px]">
                            <div className="flex gap-2 items-center">
                                <div
                                    className="rounded-full w-4 h-4 bg-[#4EE9354D]/30 flex justify-center items-center">
                                    <div className="rounded-full w-2 h-2 bg-[#39E935]"></div>
                                </div>
                                <p className="font-semibold">
                                    Ridicarea
                                </p>
                            </div>
                            <div className="flex flex-wrap md:flex-nowrap gap-3 md:gap-6">
                                <Select
                                    variant="underlined"
                                    label="Locația"
                                    placeholder="Selectează"
                                    selectorIcon={<IoIosArrowDown/>}
                                    classNames={{
                                        label: "font-bold !text-white !text-[19px] mb-2",
                                        base: "w-full md:min-w-[126px]",
                                        trigger: "border-none",
                                        value: "text-xs",
                                        selectorIcon: "mt-4 text-white w-[16px] h-[16px]"
                                    }}
                                    selectedKeys={[startLocation?.toString() ?? '']}
                                    onSelectionChange={(keys) => {
                                        setStartLocation(parseInt(keys.currentKey ?? ''))
                                    }}
                                >
                                    {rentLocations.map((city) =>
                                        <SelectItem key={city.id} textValue={city.name}>
                                            {city.name}
                                        </SelectItem>
                                    )}
                                </Select>
                                <Divider orientation="vertical"
                                         className="hidden md:block w-[1px] bg-[#C3D4E966]/40 h-[48px]"/>
                                <I18nProvider locale="ro-MD">
                                    <DatePicker
                                        variant="underlined"
                                        label="Data"
                                        classNames={{
                                            selectorIcon: "h-[16px] w-[16px]",
                                            base: "w-[45%] md:min-w-[126px]"
                                        }}
                                        minValue={today(getLocalTimeZone())}
                                        selectorIcon={<IoIosArrowDown color="white"/>}
                                        // [&>div>span]: Input's label tag, [&>div>div>div>div]: input value's tag
                                        className={`[&>div>span]:!text-base [&>div>span]:!text-white [&>div>span]:!font-bold [&>div>span]:mb-1 [&>div>div>div>div]:text-xs [&>div]:border-none`}
                                        value={startDate ? parseDate(startDate) : today(getLocalTimeZone())}
                                        onChange={(value) => setStartDate(value?.toString())}
                                    />
                                </I18nProvider>
                                <Divider orientation="vertical" className="w-[1px] bg-[#C3D4E966]/40 h-[48px]"/>
                                <TimeInput
                                    label="Timpul"
                                    classNames={{
                                        label: "text-base text-white mb-1 font-bold",
                                        inputWrapper: "border-none",
                                        base: "w-[45%] md:min-w-[126px]",
                                        input: "text-xs",
                                    }}
                                    endContent={<IoIosArrowDown className="h-5 w-5" size={20} color="white"/>}
                                    variant="underlined"
                                    hourCycle={24}
                                    granularity="minute"
                                    onChange={(value) => setStartTime(value?.toString())}
                                    value={startTime ? parseTime(startTime) : undefined}
                                />
                            </div>
                        </div>
                        <div
                            className="bg-black/70 rounded-default px-4 md:px-8 lg:px-12 py-4 lg:py-6 flex flex-col justify-between gap-[16px]">
                            <div className="flex gap-2 items-center">
                                <div className="rounded-full w-4 h-4 bg-primary/30 flex justify-center items-center">
                                    <div className="rounded-full w-2 h-2 bg-primary"></div>
                                </div>
                                <p className="font-semibold">
                                    Predarea
                                </p>
                            </div>
                            <div className="flex flex-wrap md:flex-nowrap gap-3 md:gap-6">
                                <Select
                                    variant="underlined"
                                    label="Locația"
                                    placeholder="Selectează"
                                    selectorIcon={<IoIosArrowDown/>}
                                    classNames={{
                                        label: "font-bold !text-white !text-[19px] mb-2",
                                        base: "w-full md:min-w-[126px]",
                                        trigger: "border-none",
                                        value: "text-xs",
                                        selectorIcon: "mt-4 text-white w-[16px] h-[16px]"
                                    }}
                                    selectedKeys={[endLocation?.toString() ?? '']}
                                    onSelectionChange={(keys) => setEndLocation(parseInt(keys.currentKey ?? ''))}
                                >
                                    {rentLocations.map((city) =>
                                        <SelectItem key={city.id} textValue={city.name}>
                                            {city.name}
                                        </SelectItem>
                                    )}
                                </Select>
                                <Divider orientation="vertical"
                                         className="hidden md:block w-[1px] bg-[#C3D4E966]/40 h-[48px]"/>
                                <I18nProvider locale="ro-MD">
                                    <DatePicker
                                        variant="underlined"
                                        label="Data"
                                        classNames={{
                                            selectorIcon: "h-[16px] w-[16px]",
                                            base: "w-[45%] md:min-w-[126px]"
                                        }}
                                        selectorIcon={<IoIosArrowDown color="white"/>}
                                        // [&>div>span]: Input's label tag, [&>div>div>div>div]: input value's tag
                                        className={`[&>div>span]:!text-base [&>div>span]:!text-white [&>div>span]:!font-bold [&>div>span]:mb-1
              [&>div>div>div>div]:text-xs [&>div]:border-none`}
                                        onChange={(value) => setEndDate(value?.toString())}
                                        value={endDate ? parseDate(endDate) : today(getLocalTimeZone())}
                                        minValue={startDate ? parseDate(startDate) : today(getLocalTimeZone())}
                                    />
                                </I18nProvider>
                                <Divider orientation="vertical" className="w-[1px] bg-[#C3D4E966]/40 h-[48px]"/>
                                <TimeInput
                                    label="Timpul"
                                    classNames={{
                                        label: "text-base text-white mb-1 font-bold",
                                        inputWrapper: "border-none",
                                        base: "w-[45%] md:min-w-[126px]",
                                        input: "text-xs",
                                    }}
                                    endContent={<IoIosArrowDown className="h-5 w-5" size={20} color="white"/>}
                                    variant="underlined"
                                    hourCycle={24}
                                    granularity="minute"
                                    onChange={(value) => setEndTime(value?.toString())}
                                    value={endTime ? parseTime(endTime) : undefined}
                                />
                            </div>
                        </div>
                    </div>
                </form>
            </SectionWrapper>
            <SectionWrapper className="mt-[63px]">
                <form
                    className="rounded-default px-[20px] lg:px-[44px] py-4 sm:pt-0 flex flex-col md:flex-row [&>div]:w-full md:[&>div]:w-auto
             flex-wrap items-center bg-primary justify-between gap-4 md:gap-[2%] font-medium text-[24px] lg:text-[33px]">
                    <p>
                        Filtru:
                    </p>
                    <div className="flex flex-col items-center gap-1">
                        <p>
                            Marca
                        </p>
                        <Select
                            label="Select your car"
                            variant="bordered"
                            radius="full"
                            size="sm"
                            onSelectionChange={(keys) => {
                                setBrand(parseInt(keys.currentKey ?? ''))
                                setModel(undefined)
                            }}
                            classNames={{
                                base: "w-full md:min-w-36 lg:min-w-48",
                                trigger: "border-white border-[1.5px]",
                                label: "text-white text-xs",
                            }}
                        >
                            {brandFilters.map((brand) =>
                                <SelectItem key={brand.id}>
                                    {brand.name}
                                </SelectItem>
                            )}
                        </Select>
                    </div>
                    <div className="flex flex-col items-center gap-1">
                        <p>
                            Model
                        </p>
                        <Select
                            label="Select your car"
                            variant="bordered"
                            radius="full"
                            onSelectionChange={(keys) => setModel(parseInt(keys.currentKey ?? ''))}
                            isDisabled={!brand}
                            size="sm"
                            classNames={{
                                base: "w-full md:min-w-36 lg:min-w-48",
                                trigger: "border-white border-[1.5px]",
                                label: "text-white text-xs"
                            }}
                        >
                            {brand
                                ? (brandFilters?.find((filter) => filter.id === brand)?.models ?? [])
                                    .map((model) =>
                                        <SelectItem key={model.id}>
                                            {model.name}
                                        </SelectItem>
                                    )
                                : <SelectItem key="no brand">
                                    Fără Marcă
                                </SelectItem>}
                        </Select>
                    </div>
                    <div className="flex flex-col items-center gap-1">
                        <p>
                            Nr. Locuri
                        </p>
                        <Select
                            label="Selectați"
                            variant="bordered"
                            radius="full"
                            size="sm"
                            classNames={{
                                base: "w-full md:min-w-36 lg:min-w-48",
                                trigger: "border-white border-[1.5px]",
                                label: "text-white text-xs"
                            }}
                            onSelectionChange={(keys) => setSeat(parseInt(keys.currentKey ?? ''))}
                        >
                            {seatsFilter.map((item) =>
                                <SelectItem key={item.id}>
                                    {item.name}
                                </SelectItem>
                            )}
                        </Select>
                    </div>
                    <div className="flex flex-col gap-1 text-white">
                        <p>
                            Preț
                        </p>
                        <Slider
                            aria-label="Price"
                            value={maxPrice}
                            onChange={(value) => setMaxPrice(value)}
                            maxValue={MAX_PRICE}
                            classNames={{
                                base: "w-full md:w-48 lg:w-52 xl:w-72",
                                thumb: "bg-white",
                                filler: "bg-white rounded-full",
                                track: "border-none"
                            }}
                        />
                        <p className={`${plusJakartaSansFont.className} text-xl font-semibold`}>
                            Max. {maxPrice} €
                        </p>
                    </div>
                </form>
            </SectionWrapper>
            <SectionWrapper className="mt-[74px]">
                {
                    (cars?.other ?? []).length > 0 && (
                        <>
                            <div className="flex gap-2 items-center font-medium text-[33px]">
                                {/*<Image src="/icon-fire.svg" alt="fire icon" className="w-[37px] h-[37px]"/>*/}
                                Toate
                            </div>
                            <CarCardsList items={cars?.other ?? []} className="mt-[35px]"/>
                        </>
                    )
                }
                {
                    (cars?.popular ?? []).length > 0 && (
                        <>
                            <div className="flex gap-2 items-center font-medium text-[33px] mt-[100px]">
                                <Image src="/icon-fire.svg" alt="fire icon" className="w-[37px] h-[37px]"/>
                                Populare
                            </div>
                            <CarCardsList items={cars?.popular ?? []} className="mt-[35px]"/>
                        </>
                    )
                }
                {
                    (cars?.new ?? []).length > 0 && (
                        <>
                            <div className="flex gap-2 items-center font-medium text-[33px] mt-[100px]">
                                <Image src="/icon-car.svg" alt="car icon" className="w-[48px] h-[48px]"/>
                                Maşini noi
                            </div>
                            <CarCardsList items={cars?.new ?? []} className="mt-[35px] mb-[158px]"/>
                        </>
                    )
                }
            </SectionWrapper>
        </>
    );
};