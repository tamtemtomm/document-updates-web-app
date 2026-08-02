import type { CreateDocumentPayload } from "../types/createDocumentPayload";

export const createDocument = async ({
  documentType,
  data,
  userCheckNip,
  userApproveNip,
}: CreateDocumentPayload) => {
  const response = await fetch("http://localhost:5000/api/documents/create", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    credentials: "include",
    body: JSON.stringify({
      documentType,
      data,
      userCheckNip,
      userApproveNip,
    }),
  });

  const result = await response.json();

  if (!response.ok) {
    throw new Error(result.error || "Failed to create document");
  }

  return result;
};
