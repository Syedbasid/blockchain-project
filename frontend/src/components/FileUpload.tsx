"use client";
import { useState } from "react";
import { uploadToIPFS } from "@/utils/ipfs";

export default function FileUpload({ onUpload }: { onUpload: (fileHash: string) => void }) {
    const [file, setFile] = useState<File | null>(null);

    const handleFileChange = (event: React.ChangeEvent<HTMLInputElement>) => {
        if (event.target.files) {
            setFile(event.target.files[0]);
        }
    };

    const handleUpload = async () => {
        if (!file) return alert("Please select a file.");
        const fileHash = await uploadToIPFS(file);
        onUpload(fileHash);
    };

    return (
        <div className="p-4 bg-gray-200 rounded">
            <input type="file" onChange={handleFileChange} className="mb-2" />
            <button className="bg-green-500 text-white px-4 py-2" onClick={handleUpload}>Upload</button>
        </div>
    );
}