"use client"

import {JSX, useEffect, useState} from "react";
import {Button, DatePicker, Divider, Input, Select, SelectItem, TimeInput} from "@nextui-org/react";
import {DateValue, getLocalTimeZone, today} from "@internationalized/date";
import {I18nProvider} from "@react-aria/i18n";
import {RxArrowTopRight} from "react-icons/rx";
import {FiPhoneCall} from "react-icons/fi";

const InsuranceTypes = ["casco", 'nocasco', 'cisco'];

type FormType = JSX.IntrinsicElements["form"];
interface Props extends FormType{
  price: number
}

export default function PriceCalculatorForm({price, className, ...props}: Props) {
  const [totalPrice, setTotalPrice] = useState(0);
  const [numberOfDays, setNumberOfDays] = useState(0);
  const [startDate, setStartDate] = useState<DateValue>();
  const [endDate, setEndDate] = useState<DateValue>();

  // Calculate difference in days and the total price
  useEffect(() => {
    if (!endDate) return;
    if (!startDate) return;

    const differenceInDays = endDate.compare(startDate)

    if (differenceInDays < 0) return;

    setTotalPrice(price * differenceInDays);
    setNumberOfDays(differenceInDays);
  }, [startDate, endDate, price]);

 return (
     <form className={`flex flex-col items-center rounded-default bg-[#252525] gap-6 px-4 py-6 font-semibold ${className}`} {...props}>
       <p className="text-[34px]">
         Calculator de preţ
       </p>
       <div className="flex flex-col gap-[14px] w-full">
         <I18nProvider locale="ro-MD">
           <DatePicker
               variant="bordered"
               label="Data eliberării"
               radius="full"
               value={startDate}
               onChange={setStartDate}
               minValue={today(getLocalTimeZone())}
               maxValue={endDate}
           />
         </I18nProvider>
         <I18nProvider locale="ro-MD">
           <DatePicker
               variant="bordered"
               label="Data returnării"
               value={endDate}
               onChange={setEndDate}
               radius="full"
               minValue={startDate || today(getLocalTimeZone())}
           />
         </I18nProvider>
         <div className="flex gap-2 w-full">
           <Input
               variant="bordered"
               label="Locul preluării"
               radius="full"
               className="w-[60%]"
           />
           <TimeInput
               variant="bordered"
               label="Ora"
               hourCycle={24}
               className="w-[35%]"
               radius="full"
           />
         </div>
         <Select
             variant="bordered"
             label="Tipul asigurării"
             radius="full"
         >
           {InsuranceTypes.map(item =>
               <SelectItem key={item}>
                 {item}
               </SelectItem>
           )}
         </Select>
       </div>
       <Divider className="w-[85%]"/>
       <div className="flex flex-col gap-6 w-full px-4 text-xl md:text-[22px] lg:text-[28px]">
         <div className="flex justify-between w-full">
           Preț pe zi
           <span>{price} €</span>
         </div>
         <div className="flex justify-between w-full">
           Numărul de zile
           <span>{numberOfDays}</span>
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
             className="w-[55%]"
         />
         <Input
             variant="bordered"
             label="Telefon"
             type="number"
             radius="full"
             className="w-[40%]"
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
         <Button
             radius="full"
             className="bg-primary lg:px-10 text-[24px]"
             endContent={<RxArrowTopRight />}
         >
           Rezervă
         </Button>
         <span>sau</span>
         <Button
             radius="full"
             className="bg-primary"
             isIconOnly
         >
           <FiPhoneCall size={24}/>
         </Button>
       </div>
     </form>
);
};