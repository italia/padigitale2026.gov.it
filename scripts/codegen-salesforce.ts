import { createRequire } from "node:module";
import { Connection, registry } from "jsforce";
import { connectToSalesforce } from "../lib/salesforce-auth";

const usedObjects = new Set([
  "Contact",
  "ContentVersion",
  "Informazione_CMS_Avviso__c",
  "outfunds__Funding_Program__c",
]);

const { accessToken, instanceUrl } = await connectToSalesforce();
if (!accessToken) {
  throw new Error("Il login Salesforce non ha restituito un token");
}

// Let the generator use the authenticated session for this process only.
registry.getConnectionConfig = async () => ({ accessToken, instanceUrl });
registry.saveConnectionConfig = async () => {};
process.argv.push("--connection", "codegen");

const { describe, describeGlobal } = Connection.prototype;
Connection.prototype.describeGlobal = async function () {
  const result = await describeGlobal.call(this);
  const sobjects = result.sobjects.filter(({ name }) => usedObjects.has(name));
  const visibleObjects = new Set(sobjects.map(({ name }) => name));
  const missingObjects = [...usedObjects].filter(
    (name) => !visibleObjects.has(name),
  );
  if (missingObjects.length > 0) {
    throw new Error(
      `Oggetti Salesforce non visibili: ${missingObjects.join(", ")}`,
    );
  }
  return { ...result, sobjects };
};

Connection.prototype.describe = async function (name) {
  const result = await describe.call(this, name);
  const fields = result.fields.map((field) => {
    if (field.type !== "reference") return field;

    // JSforce renders references with multiple targets against the Name object.
    const targets = field.referenceTo ?? [];
    return targets.length === 1 && usedObjects.has(targets[0])
      ? field
      : { ...field, relationshipName: null };
  });
  const childRelationships = result.childRelationships.filter(
    ({ childSObject }) => usedObjects.has(childSObject),
  );

  return { ...result, fields, childRelationships };
};

const require = createRequire(import.meta.url);
require("jsforce/bin/jsforce-gen-schema");
