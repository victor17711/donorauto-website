"use client"

import React, {JSX} from "react";
import {zodResolver} from "@hookform/resolvers/zod";
import {Controller, useForm} from "react-hook-form";
import {Button, Checkbox, Input, Textarea} from "@nextui-org/react";
import {z} from "zod";
import {contactSchema} from "@/app/lib/utils/zodSchemas";
import {Link} from "@nextui-org/link";
import {termsLink} from "@/app/lib/links";
import {post} from "@/app/lib/utils/request";

type ContactFormType = z.infer<typeof contactSchema>;
type Props = JSX.IntrinsicElements["form"];
const labelClassname = "text-[18px] font-semibold !text-white mb-4";

export default function ContactsForm({className, ...props}: Props) {
    const {
        handleSubmit,
        register,
        control,
        reset,
        formState: {
            errors,
            isSubmitting
        }
    } = useForm<ContactFormType>({
        resolver: zodResolver(contactSchema),
    });

    const onSubmit = handleSubmit(async (data) => {
        const formData = new FormData();
        formData.append('lastName', data.lastName);
        formData.append('firstName', data.firstName);
        formData.append('message', data.message);
        formData.append('phone', data.phone);
        formData.append('email', data.email);

        post('/contacts', formData)
            .then((response) => {
                if(response.success) {
                    reset();
                } else {
                    alert('Eroare la trimiterea formei');
                }
            })
    })


    return (
        <form onSubmit={onSubmit} className={`flex flex-col gap-7 ${className}`} {...props}>
            <div className="flex flex-col md:flex-row justify-between gap-12 xl:gap-20 w-full">
                <Input
                    autoFocus
                    label="Nume"
                    placeholder="Introduceți numele dvs."
                    errorMessage={errors.lastName?.message}
                    isInvalid={!!errors.lastName}
                    classNames={{
                        label: labelClassname
                    }}
                    variant="underlined"
                    type="text"
                    {...register("lastName")}
                />
                <Input
                    label="Prenume"
                    placeholder="Introduceți prenumele dvs."
                    errorMessage={errors.firstName?.message}
                    isInvalid={!!errors.firstName}
                    classNames={{
                        label: labelClassname
                    }}
                    variant="underlined"
                    type="text"
                    {...register("firstName")}
                />
            </div>
            <div className="flex flex-col md:flex-row justify-between gap-12 xl:gap-20 w-full">
                <Input
                    autoFocus
                    label="Telefon"
                    placeholder="Introduceți tel. dvs."
                    errorMessage={errors.phone?.message}
                    isInvalid={!!errors.phone}
                    classNames={{
                        label: labelClassname
                    }}
                    variant="underlined"
                    type="text"
                    {...register("phone")}
                />
                <Input
                    label="E-mail"
                    placeholder="Introduceți email dvs."
                    errorMessage={errors.email?.message}
                    isInvalid={!!errors.email}
                    classNames={{
                        label: labelClassname
                    }}
                    variant="underlined"
                    type="email"
                    {...register("email")}
                />
            </div>
            <Textarea
                label="Mesaj"
                placeholder="Scrie-ți mesajul"
                errorMessage={errors.message?.message}
                isInvalid={!!errors.message}
                classNames={{
                    label: labelClassname
                }}
                variant="underlined"
                type="text"
                minRows={6}
                {...register("message")}
            />
            <div className="flex flex-col gap-1 text-[18px] font-medium">
                <Controller
                    control={control}
                    name='terms'
                    render={({field: {onChange, value, ...field}}) => (
                        <Checkbox
                            classNames={{wrapper: errors.terms ? "before:border-danger" : "before:border-white"}}
                            onChange={onChange}
                            isSelected={value}
                            {...field}
                        >
                            Accept
                            <Link href={termsLink} className="cursor-pointer underline text-[18px] font-medium mx-1">
                                Termenii și Condițiile
                            </Link>
                            acestui website
                        </Checkbox>
                    )}
                />
                {errors.terms && <div className="text-tiny text-danger font-[400]">{errors.terms.message}</div>}
            </div>
            <Button
                radius="full"
                className="bg-primary self-start font-semibold text-[18px] w-[133px] h-[40px] mt-6"
                type="submit"
                isLoading={isSubmitting}
            >
                Trimite
            </Button>
        </form>
    );
};