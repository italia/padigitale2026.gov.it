import Image from "next/image";
import MatomoTracker from "./MatomoTracker";

const MATOMO_URL = "https://ingestion.webanalytics.italia.it";

export default function WebAnalyticsItalia() {
  const siteId = process.env.NEXT_PUBLIC_MATOMO_SITE_ID || "2020";
  const pixelParams = new URLSearchParams({
    idsite: siteId,
    rec: "1",
    url: "https://padigitale2026.gov.it/",
  });

  return (
    <>
      <MatomoTracker url={MATOMO_URL} siteId={siteId} />
      <noscript>
        <Image
          src={`${MATOMO_URL}/matomo.php?${pixelParams}`}
          width={1}
          height={1}
          unoptimized
          loading="eager"
          alt=""
        />
      </noscript>
    </>
  );
}
