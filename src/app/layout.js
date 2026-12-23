import "./globals.css";

export const metadata = {
  title: "EnglishQA 2",
  description: "English Grammar Questions and Quiz Platform"
}

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body> {children} </body>
    </html>
  );
}