import { type JsonValue, sendPostToBetterStack } from "@/lib/datocms";
import { getSalesforceToken } from "./auth";
import type { records } from "./types";

const version = "v57.0";

async function readSalesforceResponse(
  functionName: string,
  payload: object,
  response: Response,
): Promise<JsonValue> {
  const responseText = await response.text();
  let responseData: JsonValue;
  try {
    responseData = JSON.parse(responseText);
  } catch (error) {
    console.log(error);
    responseData = null;
  }

  await sendPostToBetterStack({
    message: `${functionName} called`,
    level: "info",
    metadata: {
      function: functionName,
      payload: JSON.stringify(payload),
      response: {
        status: response.status,
        statusText: response.statusText,
        text: responseText,
        data: responseData,
      },
    },
  });

  const firstResult: JsonValue | undefined = Array.isArray(responseData)
    ? responseData[0]
    : undefined;
  const hasErrors =
    typeof firstResult === "object" &&
    firstResult !== null &&
    "errors" in firstResult &&
    Array.isArray(firstResult.errors) &&
    firstResult.errors.length > 0;

  if (!response.ok || hasErrors) {
    throw new Error(
      `Errore nella richiesta a Salesforce: ${response.status} ${response.statusText}. Dettagli: ${responseText}`,
    );
  }

  return responseData;
}

export async function upsertFaqAggiornamenti(records: records[]) {
  try {
    // Ottieni il token di autenticazione
    const authData = await getSalesforceToken();

    // Prepara il payload per la richiesta PATCH
    const payload = {
      allOrNone: false,
      records: records,
    };

    // Esegui la richiesta PATCH a Salesforce
    const response = await fetch(
      `${authData.instanceUrl}/services/data/${version}/composite/sobjects/Informazione_CMS_Avviso__c/External_ID__c`,
      {
        method: "PATCH",
        headers: {
          Authorization: `${authData.tokenType} ${authData.accessToken}`,
          "Content-Type": "application/json",
        },
        body: JSON.stringify(payload),
      },
    );

    return await readSalesforceResponse(
      "upsertFaqAggiornamenti",
      payload,
      response,
    );
  } catch (error) {
    console.error(
      "Errore durante l'aggiornamento dei record in Salesforce:",
      error,
    );
    throw new Error(
      `Errore nell\' aggiornamento dei record in Salesforce: ${error}`,
    );
  }
}

export async function cancellazioneLineeGuidaFaqAggiornamenti(
  records: records[],
) {
  try {
    // Ottieni il token di autenticazione
    const authData = await getSalesforceToken();

    // Prepara il payload per la richiesta PATCH
    const payload = {
      allOrNone: false,
      records: records,
    };

    // Esegui la richiesta PATCH a Salesforce
    const response = await fetch(
      `${authData.instanceUrl}/services/data/${version}/composite/sobjects/Informazione_CMS_Avviso__c/External_ID__c`,
      {
        method: "PATCH",
        headers: {
          Authorization: `${authData.tokenType} ${authData.accessToken}`,
          "Content-Type": "application/json",
        },
        body: JSON.stringify(payload),
      },
    );

    return await readSalesforceResponse(
      "cancellazioneLineeGuidaFaqAggiornamenti",
      payload,
      response,
    );
  } catch (error) {
    console.error(
      "Errore durante la cancellazione dei record in Salesforce:",
      error,
    );
    throw new Error(
      `Errore nella cancellazione dei record in Salesforce: ${error}`,
    );
  }
}

export async function creazioneLineeGuida(record: object) {
  try {
    // Ottieni il token di autenticazione
    const authData = await getSalesforceToken();

    // Esegui la richiesta POST a Salesforce
    const response = await fetch(
      `${authData.instanceUrl}/services/data/${version}/sobjects/ContentVersion`,
      {
        method: "POST",
        headers: {
          Authorization: `${authData.tokenType} ${authData.accessToken}`,
          "Content-Type": "application/json",
        },
        body: JSON.stringify(record),
      },
    );

    return await readSalesforceResponse(
      "creazioneLineeGuida",
      record,
      response,
    );
  } catch (error) {
    console.error(
      "Errore durante la creazione dei record in Salesforce:",
      error,
    );
    throw new Error(
      `Errore durante la creazione dei record in Salesforce: ${error}`,
    );
  }
}
