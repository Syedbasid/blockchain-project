import mongoose from "mongoose";

const recordSchema = new mongoose.Schema({
    studentName: String,
    institution: String,
    course: String,
    fileHash: String,
    uploadedBy: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "User",
    },
    uploadedAt: {
        type: Date,
        default: Date.now,
    },
});

const Record = mongoose.model("Record", recordSchema);

export default Record;
