import Document from "../models/Document.js";
import { isValidEmail } from "../utils/validation.js";

export const createDocument = async (req, res) => {
  try {
    const { title, content } = req.body ?? {};
    const document = await Document.create({ title, content });
    res.status(201).json({ success: true, document });
  } catch (error) {
    res.status(400).json({ success: false, message: error.message });
  }
};

export const getDocuments = async (req, res) => {
  try {
    const documents = await Document.find().sort({ updatedAt: -1 });
    res.json({ success: true, documents });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

export const getDocument = async (req, res) => {
  try {
    const document = await Document.findById(req.params.id);

    if (!document) {
      return res
        .status(404)
        .json({ success: false, message: "Document not found" });
    }

    res.json({ success: true, document });
  } catch (error) {
    res.status(400).json({ success: false, message: "Invalid document ID" });
  }
};

export const updateDocument = async (req, res) => {
  try {
    const { title, content } = req.body ?? {};
    const updates = {};
    if (title !== undefined) updates.title = title;
    if (content !== undefined) updates.content = content;

    const document = await Document.findByIdAndUpdate(req.params.id, updates, {
      new: true,
      runValidators: true,
    });

    if (!document) {
      return res
        .status(404)
        .json({ success: false, message: "Document not found" });
    }

    res.json({ success: true, document });
  } catch (error) {
    res.status(400).json({ success: false, message: error.message });
  }
};

export const shareDocument = async (req, res) => {
  try {
    const { email } = req.body ?? {};

    if (!isValidEmail(email)) {
      return res
        .status(400)
        .json({ success: false, message: "Valid email required" });
    }

    const document = await Document.findById(req.params.id);

    if (!document) {
      return res
        .status(404)
        .json({ success: false, message: "Document not found" });
    }

    const normalizedEmail = email.trim().toLowerCase();

    if (!document.sharedWith.includes(normalizedEmail)) {
      document.sharedWith.push(normalizedEmail);
      await document.save();
    }

    res.json({
      success: true,
      message: "Document shared successfully",
      document,
    });
  } catch (error) {
    res.status(400).json({ success: false, message: error.message });
  }
};

export const getSharedDocuments = async (req, res) => {
  try {
    const email = req.params.email.trim().toLowerCase();
    const documents = await Document.find({ sharedWith: email }).sort({
      updatedAt: -1,
    });

    res.json({ success: true, documents });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};
