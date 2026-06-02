import Image from "next/image";
import { Button } from "../ui/button";

const Header = () => {
  return (
    <header className="w-full px-5 flex items-center justify-between sticky top-0 left-0 z-10 bg-background min-h-17">
      <Image
        src={"/ICONNET-Logo.png"}
        width={100}
        height={100}
        alt="ICONNET Logo"
      />
      <Button asChild>
        <a
          href="https://wa.me/6285167033342?text=Halo%20saya%20mau%20daftar%20Iconnet"
          target="_blank"
          rel="noopener noreferrer"
        >
          Hubungi
        </a>
      </Button>
    </header>
  );
};

export default Header;
