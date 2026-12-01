"use client";

import { push, trackAppRouter } from "@socialgouv/matomo-next";
import { usePathname } from "next/navigation";
import { useEffect } from "react";

export default function MatomoTracker({
  url,
  siteId,
}: {
  url: string;
  siteId: string;
}) {
  const pathname = usePathname();

  useEffect(() => {
    trackAppRouter({
      url,
      siteId,
      pathname,
      cleanUrl: true,
      searchRoutes: [],
      onInitialization() {
        if (document.referrer) {
          const referrer = new URL(document.referrer);
          referrer.search = "";
          referrer.hash = "";
          push(["setReferrerUrl", referrer.href]);
        }
      },
    });
  }, [pathname, siteId, url]);

  return null;
}
