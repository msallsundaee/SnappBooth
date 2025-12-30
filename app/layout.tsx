import "./globals.css";

export const metadata = {
  title: "SnapBooth",
  description: "Web-based photobooth app",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className="min-h-screen text-neutral-900">
        {children}
      </body>
    </html>
  );
}
