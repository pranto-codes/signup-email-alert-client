import "./globals.css";

export const metadata = {
  title: "Create Account | Email Alert Practice",
  description: "A signup page for practising account creation and email alerts.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
