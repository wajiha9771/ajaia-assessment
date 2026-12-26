import express from "express";

import {
  createDocument,
  getDocuments,
  getDocument,
  updateDocument,
  shareDocument,
  getSharedDocuments,
} from "../controllers/documentController.js";

const router = express.Router();


router.post("/", createDocument);
router.get("/", getDocuments);
router.get("/shared/:email", getSharedDocuments);
router.get("/:id", getDocument);
router.put("/:id", updateDocument);
router.patch("/:id/share", shareDocument);


export default router;
