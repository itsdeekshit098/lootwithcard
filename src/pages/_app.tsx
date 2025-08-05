
import "@/styles/globals.css";
import type { AppProps } from "next/app";
import Navbar from "../components/ui/navbar"; // Adjust the import path as necessary

export default function App({ Component, pageProps }: AppProps) {
  return (
    <>
      <Navbar />
      <Component {...pageProps} />
    </>
  );
}
