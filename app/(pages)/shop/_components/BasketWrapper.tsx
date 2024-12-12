'use client'
import React from "react";
import {BasketProvider} from "@/app/(pages)/shop/_components/BasketContext";

export default function BasketWrapper({
                                          children,
                                      }: Readonly<{
    children: React.ReactNode;
}>) {
    return (
        <>
            <BasketProvider>
                {children}
            </BasketProvider>
        </>
    );
};