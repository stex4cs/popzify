import Script from "next/script";
import { PIKSEL_ID, imaPiksel } from "@/lib/piksel";
import { JE_INTERNO } from "@/lib/interno";

/**
 * Ubacuje Meta piksel i salje PageView.
 *
 * Bez podesenog ID-a ne ubacuje nista — ni skriptu, ni sliku bez
 * skripte. Zato strana bez piksela ne salje nijedan poziv ka Meti.
 */
export default function Piksel() {
  if (!imaPiksel) return null;

  return (
    <>
      <Script id="meta-piksel" strategy="afterInteractive">
        {`if(!${JE_INTERNO})!function(f,b,e,v,n,t,s){if(f.fbq)return;n=f.fbq=function(){n.callMethod?
n.callMethod.apply(n,arguments):n.queue.push(arguments)};if(!f._fbq)f._fbq=n;
n.push=n;n.loaded=!0;n.version='2.0';n.queue=[];t=b.createElement(e);t.async=!0;
t.src=v;s=b.getElementsByTagName(e)[0];s.parentNode.insertBefore(t,s)}(window,
document,'script','https://connect.facebook.net/en_US/fbevents.js');
if(window.fbq){fbq('init','${PIKSEL_ID}');fbq('track','PageView');}`}
      </Script>
      <noscript>
        {/* Bez JavaScripta posetu belezi slika. */}
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          height="1"
          width="1"
          style={{ display: "none" }}
          alt=""
          src={`https://www.facebook.com/tr?id=${PIKSEL_ID}&ev=PageView&noscript=1`}
        />
      </noscript>
    </>
  );
}
