import { Connection } from "jsforce";
import type { PAdigitale2026 } from "./salesforce-schema";

export function getSalesforceConfig() {
  const {
    SF_LOGIN_URL: loginUrl,
    SF_CLIENT_ID: clientId,
    SF_CLIENT_SECRET: clientSecret,
    SF_USERNAME: username,
    SF_PASSWORD: password,
  } = process.env;

  if (!loginUrl || !clientId || !clientSecret || !username || !password) {
    throw new Error("Configurazione OAuth Salesforce (SF_*) incompleta");
  }

  return { loginUrl, clientId, clientSecret, username, password };
}

export async function connectToSalesforce(config = getSalesforceConfig()) {
  const { loginUrl, clientId, clientSecret, username, password } = config;
  const connection = new Connection<PAdigitale2026>({
    loginUrl,
    oauth2: { clientId, clientSecret },
  });

  await connection.login(username, password);
  return connection;
}
