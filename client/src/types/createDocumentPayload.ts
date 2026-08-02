import type { WorkingInstructionDataProps } from "./workingInstruction";

export type CreateDocumentPayload = {
  documentType: string;
  data: WorkingInstructionDataProps;
  userCheckNip?: string | undefined;
  userApproveNip? : string | undefined;
};
