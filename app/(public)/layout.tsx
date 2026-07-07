import "./landing.css";

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <div className="landing-body-wrapper">
      {children}
    </div>
  );
}

