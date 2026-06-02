"use client";
import CardPrice from "@/components/common/cardPrice";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { TypographyH3, TypographyP } from "@/components/ui/typography";
import { useState } from "react";

type Region =
  | "Jawa & Bali"
  | "Area Jabodetabek"
  | "Sumatera & Kalimantan"
  | "Indonesia Timur";

interface Package {
  speed: string;
  price: string;
  spec: string[];
}

export default function PriceRegion() {
  const [region, setRegion] = useState<Region>("Jawa & Bali");

  const regionPrices: Record<Region, Package[]> = {
    "Jawa & Bali": [
      {
        speed: "35 Mbps",
        price: "Rp 239.000",
        spec: [
          "Streaming Full HD di beberapa layar bersamaan",
          "Video call & meeting online tanpa putus",
          "WFH dan belajar online makin nyaman",
          "Ideal untuk 3–5 perangkat aktif",
        ],
      },
      {
        speed: "50 Mbps",
        price: "Rp 299.000",
        spec: [
          "Streaming 4K tanpa buffering",
          "Gaming online responsif & latensi rendah",
          "Download konten besar dalam hitungan menit",
          "Ideal untuk 5–8 perangkat aktif",
        ],
      },
      {
        speed: "100 Mbps",
        price: "Rp 399.000",
        spec: [
          "Gaming kompetitif & live streaming tanpa hambatan",
          "Upload video resolusi tinggi lebih cepat",
          "Semua perangkat full speed bersamaan",
          "Ideal untuk 8+ perangkat atau kebutuhan bisnis",
        ],
      },
    ],

    "Area Jabodetabek": [
      {
        speed: "35 Mbps",
        price: "Rp 239.000",
        spec: [
          "Streaming Full HD di beberapa layar bersamaan",
          "Video call & meeting online tanpa putus",
          "WFH dan belajar online makin nyaman",
          "Ideal untuk 3–5 perangkat aktif",
        ],
      },
      {
        speed: "50 Mbps",
        price: "Rp 299.000",
        spec: [
          "Streaming 4K tanpa buffering",
          "Gaming online responsif & latensi rendah",
          "Download konten besar dalam hitungan menit",
          "Ideal untuk 5–8 perangkat aktif",
        ],
      },
      {
        speed: "100 Mbps",
        price: "Rp 399.000",
        spec: [
          "Gaming kompetitif & live streaming tanpa hambatan",
          "Upload video resolusi tinggi lebih cepat",
          "Semua perangkat full speed bersamaan",
          "Ideal untuk 8+ perangkat atau kebutuhan bisnis",
        ],
      },
    ],

    "Sumatera & Kalimantan": [
      {
        speed: "20 Mbps",
        price: "Rp 259.000",
        spec: [
          "Browsing & media sosial tanpa gangguan",
          "Streaming video HD mulus",
          "Video call jernih di Zoom atau Meet",
          "Ideal untuk 1–3 perangkat aktif",
        ],
      },
      {
        speed: "35 Mbps",
        price: "Rp 269.000",
        spec: [
          "Streaming Full HD di beberapa layar bersamaan",
          "Video call & meeting online tanpa putus",
          "WFH dan belajar online makin nyaman",
          "Ideal untuk 3–5 perangkat aktif",
        ],
      },
      {
        speed: "50 Mbps",
        price: "Rp 319.000",
        spec: [
          "Streaming 4K tanpa buffering",
          "Gaming online responsif & latensi rendah",
          "Download konten besar dalam hitungan menit",
          "Ideal untuk 5–8 perangkat aktif",
        ],
      },
      {
        speed: "100 Mbps",
        price: "Rp 499.000",
        spec: [
          "Gaming kompetitif & live streaming tanpa hambatan",
          "Upload video resolusi tinggi lebih cepat",
          "Semua perangkat full speed bersamaan",
          "Ideal untuk 8+ perangkat atau kebutuhan bisnis",
        ],
      },
    ],

    "Indonesia Timur": [
      {
        speed: "20 Mbps",
        price: "Rp 287.000",
        spec: [
          "Browsing & media sosial tanpa gangguan",
          "Streaming video HD mulus",
          "Video call jernih di Zoom atau Meet",
          "Ideal untuk 1–3 perangkat aktif",
        ],
      },
      {
        speed: "35 Mbps",
        price: "Rp 290.000",
        spec: [
          "Streaming Full HD di beberapa layar bersamaan",
          "Video call & meeting online tanpa putus",
          "WFH dan belajar online makin nyaman",
          "Ideal untuk 3–5 perangkat aktif",
        ],
      },
      {
        speed: "50 Mbps",
        price: "Rp 414.000",
        spec: [
          "Streaming 4K tanpa buffering",
          "Gaming online responsif & latensi rendah",
          "Download konten besar dalam hitungan menit",
          "Ideal untuk 5–8 perangkat aktif",
        ],
      },
      {
        speed: "100 Mbps",
        price: "Rp 680.000",
        spec: [
          "Gaming kompetitif & live streaming tanpa hambatan",
          "Upload video resolusi tinggi lebih cepat",
          "Semua perangkat full speed bersamaan",
          "Ideal untuk 8+ perangkat atau kebutuhan bisnis",
        ],
      },
    ],
  };

  return (
    <div className="w-full h-auto mt-10">
      <Card>
        <CardHeader>
          <CardTitle className="text-center text-xl sm:text-2xl md:text-3xl ">
            <h1>Temukan Paket Di Wilayahmu</h1>
          </CardTitle>
          <CardDescription className="text-center sm:text-lg md:text-xl">
            <TypographyP>
              Tersedia di berbagai wilayah dengan kecepatan terbaik.
            </TypographyP>
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="w-full h-auto grid grid-cols-1 sm:grid-cols-4 gap-2">
            <Button
              onClick={(e) => {
                e.preventDefault();
                setRegion("Jawa & Bali");
              }}
              variant={region === "Jawa & Bali" ? "default" : "outline"}
            >
              Jawa & Bali
            </Button>

            <Button
              onClick={(e) => {
                e.preventDefault();
                setRegion("Area Jabodetabek");
              }}
              variant={region === "Area Jabodetabek" ? "default" : "outline"}
            >
              Area Jabodetabek
            </Button>

            <Button
              onClick={(e) => {
                e.preventDefault();
                setRegion("Sumatera & Kalimantan");
              }}
              variant={
                region === "Sumatera & Kalimantan" ? "default" : "outline"
              }
            >
              Sumatera & Kalimantan
            </Button>
            <Button
              onClick={(e) => {
                e.preventDefault();
                setRegion("Indonesia Timur");
              }}
              variant={region === "Indonesia Timur" ? "default" : "outline"}
            >
              Indonesia Timur
            </Button>
          </div>
          <Card className="mt-4">
            <CardHeader>
              <CardTitle className="text-center text-md sm:lg md:text-xl ">
                <h1>Harga Area {region}</h1>
              </CardTitle>
              {/* <CardDescription className="text-center text-sm md:text-lg">
          <TypographyP>Tersedia berbagai pilihan kecepatan untuk mendukung aktifitas digital harian Anda.</TypographyP>
        </CardDescription> */}
            </CardHeader>
            <CardContent
              className={`w-full h-auto grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-4 justify-center`}
            >
              {regionPrices[region].map((item, index) => (
                <CardPrice
                  key={index}
                  wilayah={region}
                  speed={item.speed}
                  price={item.price}
                  spec={item.spec}
                />
              ))}
              {regionPrices[region].length === 3 && (
                <Card>
                  <CardContent className="flex items-center justify-center flex-col text-center h-full ">
                    <TypographyH3>Masih Bingung Pilih Wilayah?</TypographyH3>
                    <TypographyP>
                      <span className="text-foreground">
                        Kami siap bantu kamu temukan paket internet yang paling
                        sesuai — gratis, tanpa ribet.
                      </span>
                    </TypographyP>
                    <Button
                      asChild
                      className="mt-5 bg-green-400"
                      variant="default"
                    >
                      <a
                        href={`https://wa.me/6285167033342?text=${encodeURIComponent(`Halo kak, saya tertarik dengan layanan ICONNET tapi masih bingung soal ketersediaan di wilayah saya. Bisa bantu cek dulu?`)}`}
                        target="_blank"
                        rel="noopener noreferrer"
                      >
                        Hubungi Kami
                      </a>
                    </Button>
                  </CardContent>
                </Card>
              )}
            </CardContent>
          </Card>
        </CardContent>
      </Card>
    </div>
  );
}
