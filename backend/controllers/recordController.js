const ipfs = require("../config/ipfs");
const Record = require("../models/Record");

exports.uploadRecord = async (req, res) => {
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
};

exports.getRecord = async (req, res) => {
    try {
        const record = await Record.findById(req.params.id);
        if (!record) return res.status(404).json({ message: "Record not found" });
        res.json(record);
    } catch (error) {
        res.status(500).json({ message: "Error fetching record", error });
    }
};
