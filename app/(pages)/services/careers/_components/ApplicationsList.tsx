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
  const {isOpen, onOpen, onOpenChange, onClose} = useDisclosure();

  const onSubmit = () => {
    onClose();
    console.log(selected);
  }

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
           scrollBehavior="outside"
           backdrop="blur"
           isOpen={isOpen}
           size="xl"
           onOpenChange={onOpenChange}
           classNames={{
             wrapper: "items-end sm:items-center md:items-center",
             base: "rounded-default bg-white text-black py-1 md:px-4 my-0",
             closeButton: "top-6 right-3 text-white bg-black p-1 text-3xl"
           }}
       >
         <ModalContent>
           <ModalHeader className="flex flex-col gap-1 text-xl md:text-3xl">
             Trimite cererea acum!
           </ModalHeader>
           <ModalBody className="gap-2 md:gap-3 mb-3">
             <Input
                variant="bordered"
                label="Nume..."
                size="sm"
                classNames={{
                  inputWrapper: "rounded-default px-4 border-2",
                  label: "text-lg md:text-xl text-black"
                }}
             />
             <Input
                 variant="bordered"
                 label="Telefon..."
                 size="sm"
                 classNames={{
                   inputWrapper: "rounded-default px-4 border-2",
                   label: "text-lg md:text-xl text-black"
                 }}
             />
             <Input
                 variant="bordered"
                 label="Prenume..."
                 size="sm"
                 classNames={{
                   inputWrapper: "rounded-default px-4 border-2",
                   label: "text-lg md:text-xl text-black"
                 }}
             />
             <Textarea
                 variant="bordered"
                 label="Mesaj..."
                 size="sm"
                 classNames={{
                   inputWrapper: "rounded-default px-4 border-2",
                   label: "text-lg md:text-xl text-black"
                 }}
             />
             <Button
                 as="label"
                 size="lg"
                 className="bg-primary !text-white font-medium text-lg md:text-xl rounded-default self-end py-4"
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
                 onPress={onSubmit}
                 size="lg"
                 className="bg-black !text-white font-medium text-lg md:text-xl rounded-default w-full py-4"
             >
               Trimite
             </Button>
           </ModalFooter>
         </ModalContent>
       </Modal>
     </>
 );
};