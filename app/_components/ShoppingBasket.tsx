'use client'
import React, {useEffect, useState} from "react";
import {Image} from "@nextui-org/image";
import {get, post} from "@/app/lib/utils/request";
import {ProductItemResponse} from "@/app/types/product";
import {useBasket} from "@/app/(pages)/shop/_components/BasketContext";
import {
    Button,
    Divider,
    Input,
    Modal,
    ModalBody,
    ModalFooter,
    ModalHeader,
    Textarea,
    useDisclosure
} from "@nextui-org/react";
import {ModalContent} from "@nextui-org/modal";

export default function ShoppingBasket() {
    const [open, setOpen] = React.useState<boolean>(false);
    const [products, setProducts] = useState<ProductItemResponse[]>([]);
    const [totalPrice, setTotalPrice] = useState<number>(0);
    const {basket, clearBasket} = useBasket();
    const {isOpen, onOpen, onOpenChange, onClose} = useDisclosure();

    const [name, setName] = useState<string>('');
    const [phone, setPhone] = useState<string>('');
    const [comment, setComment] = useState<string>('');

    useEffect(() => {
        if (open) {
            const ids = Object.keys(basket).join(',');
            get(`/products/?ids=${ids.length > 0 ? ids : -1}`)
                .then((response) => {
                    if (response.success) {
                        setProducts(response.data.map(
                            (product: ProductItemResponse) =>
                                ({
                                    id: product.id,
                                    title: product.title,
                                    price: product.price_discount,
                                    priceWithDiscount: product.price,
                                    image: product.images?.[0] ?? '',
                                    category: product.category.name,

                                })
                        ));

                        let count = 0;
                        response.data.forEach((product: ProductItemResponse) => {
                            count += parseInt(basket?.[product.id]?.price?.toString()) * basket?.[product.id]?.count;
                        });
                        setTotalPrice(count);
                    }
                });
        }
    }, [basket, open])

    const onSubmit = () => {
        if (!name || !phone) {
            alert("Toate câmpurile sunt obligatorii!");
            return;
        }

        const formData = new FormData();
        formData.append('full_name', `${name}`);
        formData.append('phone', phone);
        formData.append('comment', comment ?? '');
        formData.append('products', JSON.stringify(products.map((product) => ({id: product.id, count: basket?.[product.id]?.count, price: basket?.[product.id]?.price }))));
        formData.append('total_price', totalPrice.toString());

        post(`/order/products`, formData)
            .then((response) => {
                    if (response.success) {
                        clearBasket();
                        setProducts([]);
                        onClose();
                    } else {
                        alert('A apărut o eroare la trimiterea comenzii.');
                    }
                }
            );
    }

    return (
        <div className="relative">
            <div className="bg-primary rounded-full p-1 pr-1.5 max-w-8 cursor-pointer"
                 onClick={() => setOpen(!open)}
            >
                <Image
                    src='/shopping.webp'
                    className="w-full"
                />
            </div>
            {
                open &&
                (
                    <div className="absolute top-full translate-y-3 -translate-x-1/2 bg-primary py-3 px-4 rounded-3xl">
                        {
                            products.length > 0 ?
                                products.map((product: ProductItemResponse) => (
                                    <>
                                        <div key={product.id} className="flex justify-between pt-2">
                                            <div className="text-base mr-1.5">
                                                {product.title}
                                            </div>
                                            <div className="text-base mx-1.5">
                                                {basket?.[product.id]?.count} x
                                            </div>
                                            <div className="text-base ml-1.5">
                                                {parseInt(product.price.toString())} Lei
                                            </div>
                                        </div>
                                        <Divider className="w-[97%] mx-auto bg-white/30 mb-2 mt-1"/>
                                    </>
                                ))
                                :
                                <div>
                                    Coș gol
                                </div>
                        }
                        {products.length > 0 && (
                            <>
                                <div className="mt-4 flex justify-between">
                                    <div className="">Prețul Total: </div>
                                    <div className="font-bold">{totalPrice} Lei</div>
                                </div>
                                <Button
                                    onPress={onOpen}
                                    size="sm"
                                    className="bg-black text-white font-medium text-base rounded-default w-full py-4 mt-4"
                                >
                                    Comandă!
                                </Button>
                            </>
                        )}
                    </div>
                )
            }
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