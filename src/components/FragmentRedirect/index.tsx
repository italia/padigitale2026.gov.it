"use client";

import { useRouter } from "next/navigation";
import { useEffect } from "react";

// Questo è il file JSON che contiene tutti i redirect
import redirects from "./faq_redirects.json";

export default function FragmentRedirect() {
  const router = useRouter();

  useEffect(() => {
    const hash = window.location.hash;

    if (hash) {
      const path = hash.substring(1);

      for (const redirect of redirects) {
        if (redirect.source === path) {
          router.push(redirect.destination);
        }
      }
    }
  }, [router]);

  return null;
}
