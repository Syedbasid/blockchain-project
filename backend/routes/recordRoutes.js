import express from "express";
import auth from "../middleware/auth.js";
import ipfs from "../config/ipfs.js";
import Record from "../models/Record.js";

const router = express.Router();

// Upload a new record
router.post("/upload", auth, async (req, res) => {
    try {
        const { studentName, institution, course, file } = req.body;
        const fileBuffer = Buffer.from(file, "base64");
        const result = await ipfs.add(fileBuffer);

        const newRecord = new Record({
            studentName,
            institution,
            course,
            fileHash: result.path,
            uploadedBy: req.user.id,
        });

        await newRecord.save();
        res.status(201).json({ message: "Record uploaded successfully", fileHash: result.path });
    } catch (error) {
        res.status(500).json({ message: "Upload failed", error });
    }
});

// Get a record by ID

router.get("/:id", async (req, res) => {
    try {
        const record = await Record.findById(req.params.id);
        if (!record) return res.status(404).json({ message: "Record not found" });
        res.json(record);
    } catch (error) {
        res.status(500).json({ message: "Error fetching record", error });
    }
});

export default router;
