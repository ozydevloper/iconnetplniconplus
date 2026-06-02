"use client";

import { useState } from "react";
import { Button } from "../ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "../ui/card";
import { TypographyH1, TypographyH3 } from "../ui/typography";

type tabName =
  | "Syarat Layanan ICONNET"
  | "Ketentuan Layanan ICONNET"
  | "Informasi Umum";

const SyaratDanKetentuan = () => {
  const [tab, setTab] = useState<tabName>("Syarat Layanan ICONNET");

  const content = {
    syarat: [
      "Syarat dan Ketentuan berikut berlaku untuk pengguna perseorangan (‘Pelanggan’) di layanan IconNet (‘Layanan’).",
      "Layanan IconNet diberikan kepada Pelanggan sebagai layanan dengan teknologi kecepatan dan bandwidth “up to” sehingga ICON+ tidak memberikan jaminan tertentu kepada Pelanggan atas layanan tersebut.",
      "Pelanggan mengetahui bahwa Pelanggan harus melakukan pembayaran di setiap bulan untuk memperpanjang masa aktif bulanan sesuai paket Layanan yang dipilih.",
      "Pelanggan mengetahui bahwa 1 (satu) akun Layanan IconNet terdiri dari 1 (satu) akses Broadband Internet.",
      "Pelanggan mengetahui bahwa kualitas Layanan yang diterima tergantung pada perangkat Layanan dengan perangkat penerima, baik secara langsung dan/atau tidak langsung.",
      "Layanan diberikan tanpa jaminan tertentu, tanpa jaminan gangguan Layanan dan tanpa jaminan ketersedian Layanan dimana Layanan dapat diakses secara bersamaan oleh semua Pelanggan tanpa pengaturan, alokasi dan/atau prioritas tertentu. Pelanggan berhak memperoleh dukungan teknis dan/atau non-teknis dari ICON+ yang dapat dihubungi 24 x 7 terkait dengan Layanan melalui contact center 150678.",
      "Pelanggan akan memberi izin kepada pegawai atau tenaga teknis Layanan dari ICON+ memasuki wilayah milik Pelanggan untuk melakukan instalasi, aktivasi, konfigurasi, dan/atau pemeliharaan Layanan pada saat yang telah disepakati Pelanggan.",
      "Pelanggan tidak diperkenankan untuk menjual, memanfaatkan atau membagi kembali seluruh atau sebagian Layanan untuk keperluan Pihak Ketiga selain Pelanggan.",
      "Syarat dan Ketentuan berlaku efektif setelah Pelanggan melakukan persetujuan (centang pada kolom yang disediakan) saat mengisi formulir registrasi online dan/atau saat pegawai Layanan melakukan pengisian formulir registrasi atas persetujuan Pelanggan baik secara tertulis atau lisan. ICON+ memiliki hak untuk menolak aplikasi ini tanpa penjelasan.",
      "Pelanggan menyatakan bahwa informasi yang telah diberikan kepada ICON+ adalah benar dan sepakat untuk terikat dengan Syarat dan Ketentuan Layanan. Setiap perubahan terhadap informasi yang telah diberikan wajib disampaikan kepada ICON+ selama berlangganan Layanan.",
    ],
    ketentuan: [
      "Pelanggan IconNet adalah Pelanggan yang lokasi terminasi layanannya berada pada cakupan Fiber Optik FTTH milik ICON+ untuk area redential (Rumah).",
      "Pelanggan IconNet dan IconNet+TV akan dikenakan biaya instalasi (One Time Charge) sebesar Rp 250.000,-/titik",
      "Perangkat ONT dari ICON+ adalah perangkat yang mendukung untuk dapat digunakan sebagai Access Point WIFI (standard)",
      "Masa berlangganan (sewa) layanan adalah minimal 1 tahun",
      "Pelanggan yang sudah dinyatakan melakukan terminasi dan berkenan untuk berlangganan kembali tidak akan dikenakan biaya dengan ketentuan jika kabel jaringan ICON+ masih tersedia dan layak digunakan di lokasi Pelanggan. Apabila kondisi kabel jaringan ICON+ yang terdapat di lokasi pelanggan sudah tidak layak digunakan, Pelanggan diharuskan untuk melakukan pembayaran ulang yang terdiri dari biaya instalasi.",
      "Layanan memiliki masa tenggang selama 1 (satu) hari berlaku setelah jatuh tempo masa aktif. Apabila Pelanggan telah melewati masa tenggang dan tidak melakukan pembayaran, Pelanggan dinyatakan telah melakukan terminasi.",
      "ICON+ memberikan garansi untuk perangkat ICON+ Modem dan perangkat ICON+ TV STB (set-top box) dengan jangka waktu selama masa/periode berlangganan dan berlaku setelah status Layanan Pelanggan aktif. Garansi ini tidak berlaku jika kerusakan pada perangkat terjadi akibat kecelakaan dan/atau kelalaian yang disebabkan oleh Pelanggan.",
      "Harga sudah termasuk pajak (PPN)",
      "Biaya bulanan yang telah dibayarkan tidak dapat dikembalikan atau diuangkan.",
      "Biaya bulanan dan biaya perangkat adalah biaya yang menjadi kewajiban Pelanggan dalam bentuk paket dalam masa aktif selama 30 (tiga puluh) hari termasuk namun tidak terbatas pada biaya materai, biaya tunggakan, biaya mutasi, denda keterlambatan pembayaran, atau biaya lainnya sesuai dengan peraturan perundang-undangan yang berlaku.",
      "Permohonan berhenti berlangganan TV dan atau penurunan Bandwith internet dapat diajukan setelah minimal berlangganan selama 3 (Tiga) bulan dari layanan aktif atau sejak BAIA ini di tanda tangan.",
      "Apabila pelanggan melakukan pembatalan layanan sebelum masa kontrak berakhir ( yaitu 1 tahun) maka akan dikenakan biaya pembatalan berlangganan sesuai dengan kontrak Berita Acara Instalasi yang di tanda tangani kedua pihak.",
    ],

    informasi: [
      "Keseluruhan Syarat dan Ketentuan ini tunduk pada ketentuan hukum yang berlaku di wilayah Republik Indonesia. Apabila ada perselisihan antara ICON+ dan Pelanggan terkait dengan Syarat dan Ketentuan, akan diutamakan penyelesaian melalui musyawarah untuk mufakat. Apabila tidak tercapai kata mufakat maka ICON+ berhak untuk mengajukan tuntutan atau gugatan melalui Pengadilan Negeri Jakarta Pusat.",
      "ICON+ dan Pelanggan sepakat untuk mengesampingkan ketentuan Pasal 1266 Kitab Undang undang Hukum Perdata Indonesia, sehingga atas setiap penghentian Layanan ini bersifat final berdasarkan permohonan tertulis dari Pihak yang melakukan pengentian Layanan sesuai dengan Syarat dan Ketentuan Layanan ini.",
      "Bilamana dalam menjalankan kewajiban yang tertera dalam Keseluruhan Syarat dan Ketentuan ini tidak dapat terlaksana, terhambat atau terganggu oleh sebab, akibat atau kondisi yang berada diluar kendali (force majeure), ICON+ akan memberitahukan keadaan tersebut secepatnya kepada Pelanggan dan dapat dibebaskan dari seluruh atau sebagian kewajiban yang harus dilakukan, sepanjang hal tersebut diakibatkan oleh hambatan atau gangguan tersebut. Dalam masa tidak terlaksananya kewajiban tersebut, seluruh biaya dan tagihan yang berkaitan dengan layanan yang diberikan dapat ditangguhkan.",
      "Syarat dan Ketentuan Layanan dapat berubah sewaktu-waktu dan akan diinformasikan melalui situs resmi ICON+.",
      "Syarat dan Ketentuan ini dibuat dalam dua bahasa: Bahasa Indonesia dan Bahasa Inggris. Apabila terjadi perbedaan penafsiran antara Bahasa Indonesia dengan Bahasa Inggris, akan digunakan Syarat dan Ketentuan dalam Bahasa Indonesia.",
    ],
  };

  return (
    <Card className="my-10">
      <CardHeader>
        <CardTitle>
          <h1 className="text-xl sm:text-2xl md:text-3xl">
            Syarat Dan Ketentuan
          </h1>
        </CardTitle>
      </CardHeader>
      <CardContent>
        <div className="flex flex-col item-center justify-center">
          <div className="mb-2 flex flex-wrap items-center justify-start gap-2 ">
            <Button
              variant={tab === "Syarat Layanan ICONNET" ? "default" : "outline"}
              onClick={(e) => {
                e.preventDefault();
                setTab("Syarat Layanan ICONNET");
              }}
            >
              Syarat Layanan ICONNET
            </Button>
            <Button
              variant={
                tab === "Ketentuan Layanan ICONNET" ? "default" : "outline"
              }
              onClick={(e) => {
                e.preventDefault();
                setTab("Ketentuan Layanan ICONNET");
              }}
            >
              Ketentuan Layanan ICONNET
            </Button>
            <Button
              variant={tab === "Informasi Umum" ? "default" : "outline"}
              onClick={(e) => {
                e.preventDefault();
                setTab("Informasi Umum");
              }}
            >
              Informasi Umum
            </Button>
          </div>
          <Card className="bg-primary text-background">
            <CardContent>
              <ol className="list-decimal list-inside space-y-2">
                {tab === "Syarat Layanan ICONNET" &&
                  content.syarat.map((item, key) => <li key={key}>{item}</li>)}
                {tab === "Ketentuan Layanan ICONNET" &&
                  content.ketentuan.map((item, key) => (
                    <li key={key}>{item}</li>
                  ))}
                {tab === "Informasi Umum" &&
                  content.informasi.map((item, key) => (
                    <li key={key}>{item}</li>
                  ))}
              </ol>
            </CardContent>
          </Card>
        </div>
      </CardContent>
      <CardFooter>
        <div className="w-full bg-yellow-300 text-center p-2 rounded-2xl">
          <TypographyH3>
            Noted : PLN ICONPAY / PT INDONESIA COMNET PLUS (pembayaran hanya
            lewat Virtual Account) Selebihnya dipastikan penipuan
          </TypographyH3>
        </div>
      </CardFooter>
    </Card>
  );
};

export default SyaratDanKetentuan;
