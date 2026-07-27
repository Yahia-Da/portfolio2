import Script from "next/script";
import Portfolio from "@/components/Portfolio";

export default function Home() {
  return <>
    <Portfolio />
    <Script src="/site.js" strategy="afterInteractive" />
  </>;
}
