import { Button } from "../ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "../ui/card";

const CardPrice = ({
  wilayah,
  speed,
  price,
  spec,
}: {
  wilayah: string;
  speed: string;
  price: string;
  spec: string[];
}) => {
  return (
    <Card>
      <CardHeader>
        <CardTitle className={"text-primary"}>{speed}</CardTitle>
        <CardDescription className="flex items-center justify-start">
          <h1 className="text-xl font-bold text-foreground">{price}</h1>
          <p className="text-sm">/bln</p>
        </CardDescription>
      </CardHeader>
      <CardContent>
        <ul className="space-y-2">
          <li className="flex items-start">
            <span className="inline-block w-2 h-2 bg-primary rounded-full mt-2 mr-2 shrink-0"></span>
            <span>Unlimited Kuota</span>
          </li>
          {spec.map((s, i) => (
            <li key={i} className="flex items-start">
              <span className="inline-block w-2 h-2 bg-primary rounded-full mt-2 mr-2 shrink-0"></span>
              <span>{s}</span>
            </li>
          ))}
          <li className="flex items-start">
            <span className="inline-block w-2 h-2 bg-primary rounded-full mt-2 mr-2 shrink-0"></span>
            <span>Harga belum termasuk PPN</span>
          </li>
        </ul>
      </CardContent>
      <CardFooter className="h-full items-end">
        <Button variant="default" className="w-full bg-green-400" asChild>
          <a
            href={`https://wa.me/6285167033342?text=${encodeURIComponent(`Halo kak! Saya tertarik dengan paket ICONNET di wilayah *${wilayah}* dengan kecepatan *${speed}* seharga *${price}*. Boleh info lebih lanjut cara berlangganannya?`)}`}
            target="_blank"
            rel="noopener noreferrer"
          >
            Tanya Paket
          </a>
        </Button>
      </CardFooter>
    </Card>
  );
};
export default CardPrice;
