"use client"

import {useState} from "react";
import {
  Accordion,
  AccordionItem,
  AccordionProps, Button, Input,
  Modal,
  ModalBody, ModalFooter,
  ModalHeader, Textarea,
  useDisclosure
} from "@nextui-org/react";
import {GoChevronDown} from "react-icons/go";
import ApplyButton from "@/app/(pages)/services/careers/_components/ApplyButton";
import {ModalContent} from "@nextui-org/modal";

type Application = {
  id: string,
  title: string,
  description: string
}

interface Props extends Omit<AccordionProps, 'children'> {
  applications: Application[]
}

export default function ApplicationsList({applications, className, ...props}: Props) {
  const [selected, setSelected] = useState<number>();
  const {isOpen, onOpen, onOpenChange} = useDisclosure();

 return (
     <>
       <div className={className}>
         <Accordion
             variant="splitted"
             className={`gap-4 flex`}
             showDivider
             onSelectionChange={(value) => {
               if (value === "all") return;
               const key = Array.from(value.keys())[0];

               if (key === undefined) {
                 setSelected(undefined);
               } else {
                 setSelected(parseInt(key.toString()));
               }
             }}
             {...props}
         >
           {applications.map(({title, description, id}) =>
               <AccordionItem
                   key={id}
                   title={title}
                   disableIndicatorAnimation
                   subtitle={<div className="flex gap-1 items-center">Află detalii <GoChevronDown/></div>}
                   indicator={<ApplyButton onClick={onOpen}>Aplică</ApplyButton>}
                   classNames={{
                     base: `rounded-default bg-primary px-4 md:px-10`,
                     subtitle: "text-white mt-2",
                   }}
               >
                 <p className="pb-6">
                   {description}
                 </p>
               </AccordionItem>
           )}
         </Accordion>
       </div>
       <Modal
           placement="center"
           backdrop="blur"
           isOpen={isOpen}
           size="2xl"
           onOpenChange={onOpenChange}
           scrollBehavior="outside"
           classNames={{
             base: "rounded-default bg-white text-black py-1 md:px-6",
             header: "font-semibold text-[32px] md:text-[44px]",
             closeButton: "top-6 right-3 text-white bg-black p-1 text-3xl"
           }}
       >
         <ModalContent>
           {(onClose) => (
               <>
                 <ModalHeader className="flex flex-col gap-1">
                   Trimite cererea acum!
                 </ModalHeader>
                 <ModalBody className="gap-3 md:gap-5 mb-5">
                   <Input
                      variant="bordered"
                      label="Nume..."
                      size="lg"
                      classNames={{
                        inputWrapper: "rounded-default px-4 md:px-8 border-3",
                        label: "text-2xl md:text-[32px] text-black"
                      }}
                   />
                   <Input
                       variant="bordered"
                       label="Telefon..."
                       size="lg"
                       classNames={{
                         inputWrapper: "rounded-default px-4 md:px-8 border-3",
                         label: "text-2xl md:text-[32px] text-black"
                       }}
                   />
                   <Input
                       variant="bordered"
                       label="Prenume..."
                       size="lg"
                       classNames={{
                         inputWrapper: "rounded-default px-4 md:px-8 border-3",
                         label: "text-2xl md:text-[32px] text-black"
                       }}
                   />
                   <Textarea
                       variant="bordered"
                       label="Mesaj..."
                       size="lg"
                       minRows={4}
                       classNames={{
                         inputWrapper: "rounded-default px-4 md:px-8 border-3",
                         label: "text-2xl md:text-[32px] text-black"
                       }}
                   />
                   <Button
                       as="label"
                       size="lg"
                       className="bg-primary !text-white font-bold text-2xl md:text-[28px] rounded-default self-end py-6"
                   >
                     Încarcă CV
                     <input
                         type="file"
                         className="hidden"
                     />
                   </Button>
                 </ModalBody>
                 <ModalFooter>
                   <Button
                       onPress={onClose}
                       size="lg"
                       className="bg-black !text-white font-bold text-2xl md:text-[28px] rounded-default w-full py-6"
                   >
                     Trimite
                   </Button>
                 </ModalFooter>
               </>
           )}
         </ModalContent>
       </Modal>
     </>
 );
};