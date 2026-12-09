"use server";

import type { CardsGridAnnouncementRecord } from "@/graphql/generated";
import { getAvvisi } from "@/lib/salesforce";

export async function fetchAnnouncements(props: CardsGridAnnouncementRecord) {
  try {
    if (!process.env.AVVISI_URL) {
      console.error("AVVISI_URL must be defined.");
      return [];
    }

    const beneficiariLabels =
      props.beneficiari
        ?.map((beneficiario) => beneficiario.label)
        .filter(
          (label): label is string => label !== null && label !== undefined,
        ) || [];
    const avvisi = await getAvvisi(
      Number(props.sectionFields?.number) ?? 3,
      "DESC",
      beneficiariLabels,
    );
    return avvisi;
  } catch (error) {
    console.error("Error fetching announcements:", error);
    if (error instanceof Error) {
      console.error("Error details:", error.message, error.stack);
    }
    return [];
  }
}
