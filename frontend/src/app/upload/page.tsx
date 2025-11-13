"use client";
import { useState } from "react";
import { uploadToIPFS } from "@/utils/ipfs";
import { api } from "@/utils/api";

export default function UploadPage() {
  const [file, setFile] = useState<File | null>(null);

  const handleFileChange = (e: any) => {
    setFile(e.target.files[0]);
  };

  const handleUpload = async () => {
    if (!file) return alert("Please select a file");

    const cid = await uploadToIPFS(file);
    if (!cid) return alert("File upload failed");

    await api.post("/files", { cid, filename: file.name });
    alert("File uploaded successfully!");
  };

  return (
    <div className="p-6">
      <h1 className="text-3xl font-bold">Upload Academic File</h1>
      <input type="file" onChange={handleFileChange} className="border p-2 mt-4" />
      <button onClick={handleUpload} className="bg-green-500 text-white px-4 py-2 rounded mt-4">
        Upload to IPFS
      </button>
    </div>
  );
}