"use server";

import type { AllFilteredUpdatesQuery } from "@/graphql/generated";
import { getAllFilteredUpdates } from "@/lib/datocms";

export default async function filterUpdates({
  idBeneficiari,
}: {
  idBeneficiari: string[];
}) {
  return (await getAllFilteredUpdates(
    idBeneficiari,
  )) as AllFilteredUpdatesQuery;
}
