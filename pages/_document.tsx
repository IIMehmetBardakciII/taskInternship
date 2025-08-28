import { Html, Head, Main, NextScript } from "next/document";
//*! Google fonts cant be used within pages route.
// import { Roboto } from 'next/font/google'
// const roboto = Roboto({
//   subsets: ['latin'],
//   variable: "--font-montserrat", // CSS değişken adı
//   weight: ["100", "200", "300", "400", "500", "600", "700", "800", "900"],
// })
export default function Document() {
  return (
    <Html lang="en">
      <Head/>
      <body className={`antialiased`}>
        <Main />
        <NextScript />
      </body>
    </Html>
  );
}
