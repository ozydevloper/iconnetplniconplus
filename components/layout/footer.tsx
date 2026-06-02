import { Card, CardContent } from "../ui/card";
import { TypographyP } from "../ui/typography";

const Footer = () => {
  return (
    <Card>
      <CardContent className="text-center">
        <TypographyP>
          ©2026 ICONNET Official. All Rights Reserved. Published by Vercel
        </TypographyP>
      </CardContent>
    </Card>
  );
};

export default Footer;
