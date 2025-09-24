
export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
   <>
   <h1>Inner layout item</h1>
   {children}
   </>
      
  );
}
