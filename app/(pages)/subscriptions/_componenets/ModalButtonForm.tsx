'use client'
import React, {useState} from "react";
import {post} from "@/app/lib/utils/request";
import {
    Button,
    Input,
    Modal,
    ModalBody,
    ModalFooter,
    ModalHeader,
    Textarea,
    useDisclosure
} from "@nextui-org/react";
import {ModalContent} from "@nextui-org/modal";

export default function ModalButtonForm({ id } : {id: number}) {
    const {isOpen, onOpen, onOpenChange, onClose} = useDisclosure();

    const [name, setName] = useState<string>('');
    const [phone, setPhone] = useState<string>('');
    const [comment, setComment] = useState<string>('');

    const onSubmit = () => {
        if (!name || !phone) {
            alert("Toate câmpurile sunt obligatorii!");
            return;
        }

        const formData = new FormData();
        formData.append('full_name', `${name}`);
        formData.append('phone', phone);
        formData.append('comment', comment ?? '');
        formData.append('subscription', id?.toString() ?? '');

        post(`/order/subscription`, formData)
            .then((response) => {
                    if (response.success) {
                        onClose();
                    } else {
                        alert('A apărut o eroare la trimiterea comenzii.');
                    }
                }
            );
    }

    return (
        <div>
            <Button
                radius="full"
                className="px-8 xl:px-10 bg-primary text-lg mb-2 w-full sm:w-auto"
                onClick={onOpen}
            >
                Comandă!
            </Button>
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
                        Trimite comanda acum!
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
                        <Textarea
                            variant="bordered"
                            label="Comentariu..."
                            size="sm"
                            classNames={{
                                inputWrapper: "rounded-default px-4 border-2",
                                label: "text-lg md:text-xl text-black"
                            }}
                            value={comment}
                            onChange={(e) => setComment(e.target.value)}
                        />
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
        </div>
    );
};