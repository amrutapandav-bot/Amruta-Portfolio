import "./globals.css";

export const metadata = {
  title: "Amruta Pandav | Academic Portfolio",
  description: "Academic portfolio of Amruta Pandav, Assistant Professor."
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
