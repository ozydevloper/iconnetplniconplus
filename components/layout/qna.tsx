"use client";
import { ChevronDownIcon } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "../ui/card";
import {
  Collapsible,
  CollapsibleContent,
  CollapsibleTrigger,
} from "../ui/collapsible";
import { Button } from "../ui/button";

const QnA = () => {
  const qna = [
    {
      tanya: "Iconnet itu internet buat siapa sih?",
      jawab:
        "Buat semua orang rumahan, kos-kosan, sampai usaha kecil. Selama masih ada di area coverage kami, langsung bisa daftar!",
    },
    {
      tanya: "Harganya bikin kantong aman ga?",
      jawab:
        "Tenang, ada berbagai paket yang bisa disesuaiin sama kebutuhan dan budget kamu. Mulai dari yang basic sampai yang ngebut banget.",
    },
    {
      tanya: "Pasangnya ribet ga? Lama ga?",
      jawab:
        "Gampang banget. Tim kami yang urus dari A-Z, kamu tinggal duduk manis aja.",
    },
    {
      tanya: "Kalau internet lagi gangguan, ada yang bisa dihubungi ga?",
      jawab:
        "Ada! Customer support kami siap bantu, bisa lewwat Whatsapp atau telepon",
    },
    {
      tanya: "Gimana cara daftarnya?",
      jawab:
        "Gampang banget tinggal klik tombol daftar, isi data, nanti tim kami yang follow up",
      cta: true,
    },
  ];
  return (
    <Card>
      <CardHeader>
        <CardTitle className="text-center text-xl sm:text-2xl md:text-3xl ">
          <h1>Pertanyaan Yang Sering Diajukan</h1>
        </CardTitle>
      </CardHeader>
      <CardContent>
        <Card className="mx-auto w-full max-w-sm">
          <CardContent>
            {qna.map((item, key) => {
              return (
                <Collapsible
                  key={key}
                  className="rounded-md data-[state=open]:bg-muted"
                >
                  <CollapsibleTrigger asChild>
                    <Button
                      variant="default"
                      className="group w-full h-auto min-h-10 whitespace-normal text-left justify-start py-2 mb-1"
                    >
                      <span className="flex-1 font-bold">{item.tanya}</span>
                      <ChevronDownIcon className="ml-2 shrink-0 transition-transform group-data-[state=open]:rotate-180" />
                    </Button>
                  </CollapsibleTrigger>
                  <CollapsibleContent className="flex flex-col items-start gap-2 p-2.5 pt-0 text-sm">
                    <div>{item.jawab}</div>
                    {item.cta && (
                      <Button asChild size="xs" className="bg-green-400">
                        <a
                          href={`https://wa.me/6285167033342?text=${encodeURIComponent(`Halo kak! Saya tertarik mau daftar layanan Iconnet nih, tapi masih bingung soal langkah-langkahnya. Bisa dibantu? 🙏`)}`}
                          target="_blank"
                          rel="noopener noreferrer"
                        >
                          Daftar
                        </a>
                      </Button>
                    )}
                  </CollapsibleContent>
                </Collapsible>
              );
            })}
          </CardContent>
        </Card>
      </CardContent>
    </Card>
  );
};

export default QnA;
