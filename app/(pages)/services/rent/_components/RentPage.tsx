"use client"

import SectionWrapper from "@/app/_components/SectionWrapper";
import {Plus_Jakarta_Sans} from "next/font/google";
import {Button, DatePicker, Divider, Select, SelectItem, Slider, SliderValue, TimeInput} from "@nextui-org/react";
import {IoIosArrowDown} from "react-icons/io";
import {getLocalTimeZone, today} from "@internationalized/date";
import {I18nProvider} from "@react-aria/i18n";
import {useState} from "react";
import {Image} from "@nextui-org/image";
import CarCardsList from "@/app/_components/CarCardsList";
import {carCardsArr} from "@/app/lib/constants";
import {CarTag} from "@/app/types";

const plusJakartaSansFont = Plus_Jakarta_Sans({
  subsets: ['latin'],
  weight: ['500', '600', '700']
})

const moldovaCities = [
  "Chișinău",
  "Bălți",
  "Tiraspol",
  "Bender (Tighina)",
  "Rîbnița",
  "Cahul",
  "Ungheni",
  "Soroca",
  "Orhei",
  "Dubăsari",
  "Comrat",
  "Edineț",
  "Ceadîr-Lunga",
  "Strășeni",
  "Fălești",
  "Hîncești",
  "Ialoveni",
  "Drochia",
  "Cimișlia",
  "Sîngerei",
  "Leova",
  "Ocnița",
  "Rezina",
  "Taraclia",
  "Șoldănești",
  "Nisporeni",
  "Basarabeasca",
  "Rîșcani",
  "Glodeni",
  "Cantemir",
  "Florești",
  "Călărași",
  "Anenii Noi",
  "Ștefan Vodă",
  "Criuleni",
  "Telenești",
  "Briceni",
  "Dondușeni",
  "Căușeni"
].sort();

const carBrandsWithModels = {
  Audi: ["A3", "A4", "A6", "Q5", "Q7"].sort(),
  BMW: ["3 Series", "5 Series", "M4", "X3", "X5"].sort(),
  Chevrolet: ["Camaro", "Equinox", "Malibu", "Silverado", "Tahoe"].sort(),
  Dacia: ["Dokker", "Duster", "Logan", "Lodgy", "Sandero"].sort(),
  Ford: ["Edge", "Escape", "Explorer", "F-150", "Mustang"].sort(),
  Honda: ["Accord", "CR-V", "Civic", "Fit", "Pilot"].sort(),
  Hyundai: ["Elantra", "Kona", "Santa Fe", "Sonata", "Tucson"].sort(),
  Kia: ["Optima", "Sorento", "Soul", "Sportage", "Telluride"].sort(),
  Lexus: ["ES", "GX", "LS", "NX", "RX"].sort(),
  Mazda: ["CX-5", "CX-9", "Mazda3", "Mazda6", "MX-5 Miata"].sort(),
  Nissan: ["Altima", "Murano", "Pathfinder", "Rogue", "Sentra"].sort(),
  Subaru: ["Crosstrek", "Forester", "Impreza", "Legacy", "Outback"].sort(),
  Tesla: ["Model 3", "Model S", "Model X", "Model Y"].sort(),
  Toyota: ["Camry", "Corolla", "Highlander", "Prius", "RAV4"].sort(),
  "Mercedes-Benz": ["C-Class", "E-Class", "GLC", "GLE", "S-Class"].sort(),
  Volkswagen: ["Atlas", "Golf", "Jetta", "Passat", "Tiguan"].sort()
};

const numbersOfSeats = Array.from({length: 12}).map((_, index) => index + 1);

const MAX_PRICE = 3000;

export default function RentPage() {
  const [brand, setBrand] = useState<keyof typeof carBrandsWithModels | undefined>();
  const [model, setModel] = useState<string>();
  const [maxPrice, setMaxPrice] = useState<SliderValue>(MAX_PRICE / 2);

 return (
     <>
       <SectionWrapper>
         <form className={`${plusJakartaSansFont.className} min-h-[360px] rounded-default bg-primary p-5 md:p-8 flex justify-between 
   flex-col lg:flex-row gap-5 bg-[url(/rent-card-background.png)] bg-no-repeat`}
         >
           <div className="flex flex-col gap-5 md:w-[40%] lg:w-[21%]">
             <h2 className="font-semibold leading-[48px] text-[32px]">
               Easy way to rent a car at a low price
             </h2>
             <p className="font-medium leading-[24px]">
               Providing cheap car rental services and safe and comfortable facilities.
             </p>
             <Button
                 type="submit"
                 radius="full"
                 size="lg"
                 className="bg-white w-[120px] text-primary font-semibold"
             >
               Rental Car
             </Button>
           </div>
           <div className="flex flex-col gap-[14px]">
             <div className="bg-black/70 rounded-default px-6 lg:px-12 py-4 lg:py-6 flex flex-col justify-between gap-[16px]">
               <div className="flex gap-2 items-center">
                 <div className="rounded-full w-4 h-4 bg-[#4EE9354D]/30 flex justify-center items-center">
                   <div className="rounded-full w-2 h-2 bg-[#39E935]"></div>
                 </div>
                 <p className="font-semibold">
                   Pick-Up
                 </p>
               </div>
               <div className="flex flex-wrap md:flex-nowrap gap-3 md:gap-6">
                 <Select
                     variant="underlined"
                     label="Locations"
                     placeholder="Select your city"
                     selectorIcon={<IoIosArrowDown/>}
                     classNames={{
                       label: "font-bold !text-white !text-[19px] mb-2",
                       base: "w-full md:min-w-[126px]",
                       trigger: "border-none",
                       value: "text-xs",
                       selectorIcon: "mt-4 text-white w-[16px] h-[16px]"
                     }}
                 >
                   {moldovaCities.map(city =>
                       <SelectItem key={city}>
                         {city}
                       </SelectItem>
                   )}
                 </Select>
                 <Divider orientation="vertical" className="hidden md:block w-[1px] bg-[#C3D4E966]/40 h-[48px]"/>
                 <I18nProvider locale="ro-MD">
                   <DatePicker
                       variant="underlined"
                       label="Date"
                       classNames={{
                         selectorIcon: "h-[16px] w-[16px]",
                         base: "w-[45%] md:min-w-[126px]"
                       }}
                       minValue={today(getLocalTimeZone())}
                       selectorIcon={<IoIosArrowDown color="white"/>}
                       // [&>div>span]: Input's label tag, [&>div>div>div>div]: input value's tag
                       className={`[&>div>span]:!text-base [&>div>span]:!text-white [&>div>span]:!font-bold [&>div>span]:mb-1
              [&>div>div>div>div]:text-xs [&>div]:border-none`}
                   />
                 </I18nProvider>
                 <Divider orientation="vertical" className="w-[1px] bg-[#C3D4E966]/40 h-[48px]"/>
                 <TimeInput
                     label="Time"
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
                 />
               </div>
             </div>
             <div
                 className="bg-black/70 rounded-default px-8 lg:px-12 py-4 lg:py-6 flex flex-col justify-between gap-[16px]">
               <div className="flex gap-2 items-center">
                 <div className="rounded-full w-4 h-4 bg-primary/30 flex justify-center items-center">
                   <div className="rounded-full w-2 h-2 bg-primary"></div>
                 </div>
                 <p className="font-semibold">
                   Drop-off
                 </p>
               </div>
               <div className="flex flex-wrap md:flex-nowrap gap-3 md:gap-6">
                 <Select
                     variant="underlined"
                     label="Locations"
                     placeholder="Select your city"
                     selectorIcon={<IoIosArrowDown/>}
                     classNames={{
                       label: "font-bold !text-white !text-[19px] mb-2",
                       base: "w-full md:min-w-[126px]",
                       trigger: "border-none",
                       value: "text-xs",
                       selectorIcon: "mt-4 text-white w-[16px] h-[16px]"
                     }}
                 >
                   {moldovaCities.map(city =>
                       <SelectItem key={city}>
                         {city}
                       </SelectItem>
                   )}
                 </Select>
                 <Divider orientation="vertical" className="hidden md:block w-[1px] bg-[#C3D4E966]/40 h-[48px]"/>
                 <I18nProvider locale="ro-MD">
                   <DatePicker
                       variant="underlined"
                       label="Date"
                       classNames={{
                         selectorIcon: "h-[16px] w-[16px]",
                         base: "w-[45%] md:min-w-[126px]"
                       }}
                       minValue={today(getLocalTimeZone())}
                       selectorIcon={<IoIosArrowDown color="white"/>}
                       // [&>div>span]: Input's label tag, [&>div>div>div>div]: input value's tag
                       className={`[&>div>span]:!text-base [&>div>span]:!text-white [&>div>span]:!font-bold [&>div>span]:mb-1
              [&>div>div>div>div]:text-xs [&>div]:border-none`}
                   />
                 </I18nProvider>
                 <Divider orientation="vertical" className="w-[1px] bg-[#C3D4E966]/40 h-[48px]"/>
                 <TimeInput
                     label="Time"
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
                 />
               </div>
             </div>
           </div>
         </form>
       </SectionWrapper>
       <SectionWrapper className="mt-[63px]">
         <form
             className="rounded-default px-[20px] lg:px-[44px] pb-3 flex flex-col md:flex-row [&>div]:w-full md:[&>div]:w-auto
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
                 selectedKeys={brand ? [brand] : []}
                 onSelectionChange={(keys) => {
                   setBrand(keys.currentKey as never)

                   // Reset model's select
                   setModel(undefined);
                 }}
                 classNames={{
                   base: "w-full md:min-w-36 lg:min-w-48",
                   trigger: "border-white border-[1.5px]",
                   label: "text-white text-xs",
                 }}
             >
               {Object.keys(carBrandsWithModels).map(brand =>
                   <SelectItem key={brand}>
                     {brand}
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
                 selectedKeys={model ? [model] : []}
                 onSelectionChange={(keys) => setModel(keys.currentKey)}
                 isDisabled={!brand}
                 size="sm"
                 classNames={{
                   base: "w-full md:min-w-36 lg:min-w-48",
                   trigger: "border-white border-[1.5px]",
                   label: "text-white text-xs"
                 }}
             >
               {brand
                   ? carBrandsWithModels[brand].map(model =>
                       <SelectItem key={model}>
                         {model}
                       </SelectItem>
                   )
                   : <SelectItem key="no brand">
                     No brand
                   </SelectItem>}
             </Select>
           </div>
           <div className="flex flex-col items-center gap-1">
             <p>
               Nr. Locuri
             </p>
             <Select
                 label="Select your car"
                 variant="bordered"
                 radius="full"
                 size="sm"
                 classNames={{
                   base: "w-full md:min-w-36 lg:min-w-48",
                   trigger: "border-white border-[1.5px]",
                   label: "text-white text-xs"
                 }}
             >
               {numbersOfSeats.map(item =>
                   <SelectItem key={item}>
                     {item.toString()}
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
               Max. ${maxPrice}
             </p>
           </div>
         </form>
       </SectionWrapper>
       <SectionWrapper className="mt-[74px]">
         <div className="flex gap-2 items-center font-medium text-[33px]">
           <Image src="/icon-fire.svg" alt="fire icon" className="w-[37px] h-[37px]"/>
           Populare
         </div>
         <CarCardsList items={carCardsArr.map(car => ({...car, tag: "popular" as CarTag}))} className="mt-[35px]"/>
         <div className="flex gap-2 items-center font-medium text-[33px] mt-[100px]">
           <Image src="/icon-car.svg" alt="car icon" className="w-[48px] h-[48px]"/>
           Maşini noi
         </div>
         <CarCardsList items={carCardsArr.map(car => ({...car, tag: "newCars" as CarTag}))} className="mt-[35px] mb-[158px]"/>
       </SectionWrapper>
     </>
 );
};