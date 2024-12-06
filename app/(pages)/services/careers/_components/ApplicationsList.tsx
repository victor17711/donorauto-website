"use client"

import {useEffect, useState} from "react";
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
import {JobsItemResponse} from "@/app/types/careers";
import {post} from "@/app/lib/utils/request";
import {id} from "postcss-selector-parser";

interface Props extends Omit<AccordionProps, 'children'> {
    applications: JobsItemResponse[]
}

export default function ApplicationsList({applications, className, ...props}: Props) {
    const [selected, setSelected] = useState<number>();
    const {isOpen, onOpen, onOpenChange, onClose} = useDisclosure();

    const [job, setJob] = useState<number>(0);
    const [name, setName] = useState<string>('');
    const [surname, setSurname] = useState<string>('');
    const [phone, setPhone] = useState<string>('');
    const [message, setMessage] = useState<string>('');
    const [cvFile, setCvFile] = useState<File | null>(null);

    const onSubmit = () => {
        if (!name || !surname || !phone || !message || !cvFile) {
            alert("Toate câmpurile sunt obligatorii!");
            return;
        }

        const formData = new FormData();
        formData.append('full_name', `${name} ${surname}`);
        formData.append('phone', phone);
        formData.append('message', message);
        formData.append('cv', cvFile);

        post(`/careers/${job}`, formData)
            .then((response) => {
                    if (response.success) {
                        onClose();
                    } else {
                        alert('A apărut o eroare la trimiterea cererii.');
                    }
                }
            );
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
                            indicator={<ApplyButton onClick={() => {
                                setJob(id);
                                onOpen();
                            }}>Aplică</ApplyButton>}
                            classNames={{
                                base: `rounded-default bg-primary px-4 md:px-10`,
                                subtitle: "text-white mt-2",
                            }}
                        >
                            <div className="pb-6" dangerouslySetInnerHTML={{__html: description}}>
                            </div>
                        </AccordionItem>
                    )}
                </Accordion>
            </div>
            <Modal
                scrollBehavior="outside"
                backdrop="blur"
                isOpen={isOpen}
                onOpenChange={onOpenChange}
                classNames={{
                    wrapper: "items-center sm:items-center md:items-center",
                    base: "rounded-default bg-white text-black my-0",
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
                            value={name}
                            onChange={(e) => setName(e.target.value)}
                        />
                        <Input
                            variant="bordered"
                            label="Telefon..."
                            size="sm"
                            classNames={{
                                inputWrapper: "rounded-default px-4 border-2",
                                label: "text-lg md:text-xl text-black"
                            }}
                            value={phone}
                            onChange={(e) => setPhone(e.target.value)}
                        />
                        <Input
                            variant="bordered"
                            label="Prenume..."
                            size="sm"
                            classNames={{
                                inputWrapper: "rounded-default px-4 border-2",
                                label: "text-lg md:text-xl text-black"
                            }}
                            value={surname}
                            onChange={(e) => setSurname(e.target.value)}
                        />
                        <Textarea
                            variant="bordered"
                            label="Mesaj..."
                            size="sm"
                            classNames={{
                                inputWrapper: "rounded-default px-4 border-2",
                                label: "text-lg md:text-xl text-black"
                            }}
                            value={message}
                            onChange={(e) => setMessage(e.target.value)}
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
                                onChange={(e) => setCvFile(e.target.files?.[0] || null)}
                            />
                        </Button>
                        <div className="text-xs text-end">(max: 2mb.)</div>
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