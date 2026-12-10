import type { BlobString, DateString } from "jsforce";
import type { PAdigitale2026 } from "@/lib/salesforce-schema";

type JsonField<Value> = Value extends DateString | BlobString ? string : Value;

type WriteFields<Fields> = {
  [Name in keyof Fields]?: JsonField<Fields[Name]>;
};

type InformazioneAvviso =
  PAdigitale2026["SObjects"]["Informazione_CMS_Avviso__c"];

export type InformazioneAvvisoPayload = WriteFields<
  InformazioneAvviso["Fields"]
> & {
  attributes: {
    type: InformazioneAvviso["Name"];
  };
  External_ID__c: InformazioneAvviso["Fields"]["External_ID__c"];
};

export type ContentVersionPayload = WriteFields<
  PAdigitale2026["SObjects"]["ContentVersion"]["Fields"]
>;
