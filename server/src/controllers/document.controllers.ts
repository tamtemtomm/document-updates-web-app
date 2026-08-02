import { Request, Response } from "express";
import Document from "../models/document.model";
import User from "../models/user.model";

export const createDocument = async (req: any, res: Response) => {
  try {
    // Get the data from body
    const { documentType, data, userCheckNip, userApproveNip } = req.body;

    // Validate required fields
    if (!documentType || !data) {
      return res.status(400).json({
        error: "documentType and data are required",
      });
    }

    // Get currently authenticated user
    const user = req.user;
    if (!user) {
      return res.status(401).json({
        error: "Unauthorized",
      });
    }

    // Find checker if provided
    let userCheck = undefined;

    if (userCheckNip) {
      userCheck = await User.findOne({
        nip: userCheckNip,
      });

      if (!userCheck) {
        return res.status(404).json({
          error: "Checker user not found",
        });
      }
    }

    // Find approver if provided
    let userApprove = undefined;

    if (userApproveNip) {
      userApprove = await User.findOne({
        nip: userApproveNip,
      });

      if (!userApprove) {
        return res.status(404).json({
          error: "Approver user not found",
        });
      }
    }

    // Create document
    const newDocument = await Document.create({
      user: user._id,
      documentType,
      data,
      userCheck: userCheck?._id ?? null,
      userApprove: userApprove?._id ?? null,
    });

    return res.status(201).json({
      message: "Document created successfully",
      document: newDocument,
    });
  } catch (error) {
    console.error("Create document error : ", error);
    return res.status(500).json({
      error: "Internal server error",
    });
  }
};
