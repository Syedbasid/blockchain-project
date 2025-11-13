"use client";
import { useEffect, useState } from "react";
import axios from "axios";
import FileUpload from "@/components/FileUpload";

export default function Dashboard() {
    const [records, setRecords] = useState<any[]>([]);

    useEffect(() => {
        async function fetchRecords() {
            const response = await axios.get("http://localhost:5000/api/records");
            setRecords(response.data);
        }
        fetchRecords();
    }, []);

    const handleFileUpload = async (fileHash: string) => {
        await axios.post("http://localhost:5000/api/records", { fileHash });
        setRecords([...records, { fileHash }]);
    };

    return (
        <div className="p-6">
            <h1 className="text-2xl font-bold mb-4">Dashboard</h1>
            <FileUpload onUpload={handleFileUpload} />
            <div className="mt-6">
                {records.map((record, index) => (
                    <div key={index} className="p-4 bg-white rounded shadow mb-2">
                        <p>IPFS Hash: {record.fileHash}</p>
                    </div>
                ))}
            </div>
        </div>
    );
}