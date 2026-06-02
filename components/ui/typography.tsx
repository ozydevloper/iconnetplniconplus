export function TypographyH1({ children }: { children: React.ReactNode }) {
  return (
    <h1 className="scroll-m-20 text-center text-4xl font-extrabold tracking-tight text-balance">
      {children}
    </h1>
  );
}

export function TypographyH2({ children }: { children: React.ReactNode }) {
  return (
    <h2
      className={`scroll-m-20 text-3xl font-semibold tracking-tight first:mt-0 `}
    >
      {children}
    </h2>
  );
}

export function TypographyH3({
  children,
  color,
}: {
  children: React.ReactNode;
  color?: boolean;
}) {
  return (
    <h3
      className={`scroll-m-20 text-2xl mb-2 font-semibold tracking-tight ${color ? "text-primary" : ""}`}
    >
      {children}
    </h3>
  );
}

export function TypographyH4({ children }: { children: React.ReactNode }) {
  return (
    <h4 className="scroll-m-20 text-xl font-semibold tracking-tight">
      {children}
    </h4>
  );
}

export function TypographyP({ children }: { children: React.ReactNode }) {
  return (
    <p className="leading-5 text-muted-foreground max-w-180">{children}</p>
  );
}
