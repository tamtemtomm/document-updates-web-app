import mongoose, { mongo } from "mongoose";

const workingInstructionSchema = new mongoose.Schema(
  {
    documentNo: {
      type: String,
      required: true,
    },

    documentTitle: {
      type: String,
      required: true,
    },

    rev: {
      type: String,
      required: true,
    },

    issueDate: {
      type: String,
      required: true,
    },

    effDate: {
      type: String,
      required: true,
    },

    modelDepartment: {
      type: String,
      required: true,
    },

    modelProduct: {
      type: String,
      required: true,
    },

    partAssy: {
      type: String,
    },

    partNo: {
      type: String,
    },

    supplier: {
      type: String,
    },

    supplierPNo: {
      type: String,
    },

    department: {
      type: String,
      required: true,
    },
  },
  { _id: false },
);

export default workingInstructionSchema
