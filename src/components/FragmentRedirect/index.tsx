"use client";

import { useRouter } from "next/navigation";
import { useEffect } from "react";

// Every key in faq_redirects.json starts with a section prefix such as "05_".
// Checking it first avoids loading the map for ordinary in-page anchors.
const FAQ_FRAGMENT_PATTERN = /^0\d_/;

export default function FragmentRedirect() {
  const router = useRouter();

  useEffect(() => {
    const path = window.location.hash.substring(1);

    if (!FAQ_FRAGMENT_PATTERN.test(path)) {
      return;
    }

    let cancelled = false;

    // Loaded on demand so the map is not part of every page bundle
    import("./faq_redirects.json").then(({ default: redirects }) => {
      const redirectMap: Record<string, string> = redirects;

      if (!cancelled && Object.hasOwn(redirectMap, path)) {
        router.push(redirectMap[path]);
      }
    });

    return () => {
      cancelled = true;
    };
  }, [router]);

  return null;
}
