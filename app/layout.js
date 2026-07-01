import "./globals.css";

export const metadata = {
  title: "The Last Programmer | Avatar Academy",
  description:
    "Master the four elements of code. An Avatar: The Last Airbender themed learning platform.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
