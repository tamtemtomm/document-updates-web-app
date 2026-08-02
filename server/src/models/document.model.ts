import mongoose from "mongoose";
import workingInstructionSchema from "./workingInstructionSchema";

const documentSchema = new mongoose.Schema({
  user: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "User",
    required: true,
  },
  documentType: {
    type: String,
    required: true,
  },

  data: {
    type: workingInstructionSchema,
    required: true,
  },

  userCheck: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "User",
  },
  userApprove: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "User",
  },
});

const Document = mongoose.model("document", documentSchema);
export default Document;
