import dotenv from "dotenv";

dotenv.config();

import type { CodegenConfig } from "@graphql-codegen/cli";

const token = process.env.DATOCMS_API_TOKEN;
const environment = process.env.DATOCMS_ENVIRONMENT ?? "main";

const config: CodegenConfig = {
  overwrite: true,
  schema: [
    {
      "https://graphql.datocms.com/": {
        headers: {
          Authorization: `Bearer ${token}`,
          Referer: "codegen",
          "X-Environment": environment,
        },
      },
    },
  ],
  documents: "./graphql/**/*.graphql",
  generates: {
    "graphql/generated.ts": {
      plugins: ["typescript", "typescript-operations", "typed-document-node"],
      config: {
        documentNodeImport: "@datocms/cda-client#TypedDocumentNode",
        useTypeImports: true,
        strictScalars: true,
        scalars: {
          BooleanType: "boolean",
          CustomData: "Record<string, unknown>",
          Date: "string",
          DateTime: "string",
          FloatType: "number",
          IntType: "number",
          ItemId: "string",
          JsonField: "unknown",
          MetaTagAttributes: "Record<string, string>",
          UploadId: "string",
        },
      },
    },
  },
};

export default config;
