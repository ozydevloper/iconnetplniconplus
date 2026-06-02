"use client";

import Image from "next/image";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "../ui/card";
import { TypographyP } from "../ui/typography";
import { useState } from "react";
import {
  Dialog,
  DialogContent,
  DialogTitle,
  DialogTrigger,
} from "../ui/dialog";
import { VisuallyHidden } from "radix-ui";

const PromoPahe = () => {
  const [open, setOpen] = useState<boolean>(false);
  return (
    <Card>
      <CardHeader>
        <CardTitle className="text-center text-xl sm:text-2xl md:text-3xl ">
          <h1>Promo Paket Hebat</h1>
        </CardTitle>
        <CardDescription className="text-center sm:text-lg md:text-xl w-full  flex items-center justify-center">
          <TypographyP>
            Nikmati Instalasi GRATIS di seluruh wilayah Jabodetabek, Banten, dan
            Bali — tanpa biaya tambahan! Promo berlaku 5 – 16 Juni 2026. Jangan
            sampai kelewatan!
          </TypographyP>
        </CardDescription>
      </CardHeader>
      <CardContent className="flex items-center justify-center ">
        <Dialog open={open} onOpenChange={setOpen}>
          <DialogTrigger asChild>
            <div className="relative w-full max-w-sm mx-auto aspect-3/4 cursor-zoom-in">
              <Image
                src="/promoPahe.png"
                alt="Promo Pahe"
                fill
                className="object-contain"
                priority
              />
            </div>
          </DialogTrigger>
          <DialogContent className="max-w-5xl w-full h-screen max-h-screen p-4 bg-black/95 flex items-center justify-center">
            <DialogTitle className="sr-only">Promo Pahe</DialogTitle>
            <div className="relative w-full h-full">
              <Image
                src="/promoPahe.png"
                alt="Promo Pahe Detail"
                fill
                className="object-contain"
                priority
              />
            </div>
          </DialogContent>
        </Dialog>
      </CardContent>
    </Card>
  );
};

export default PromoPahe;
