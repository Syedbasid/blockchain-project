import Link from "next/link";

interface Record {
    studentName: string;
    course: string;
    fileHash: string;
}

interface RecordCardProps {
    record: Record;
}

export default function RecordCard({ record }: RecordCardProps) {
    return (
        <div className="card">
            <h2 className="text-lg font-semibold">{record.studentName}</h2>
            <p className="text-gray-600">{record.course}</p>
            <p className="text-sm text-gray-500">IPFS Hash: {record.fileHash}</p>
            <Link href={`https://ipfs.io/ipfs/${record.fileHash}`} target="_blank" className="text-blue-500 underline">
                View Record
            </Link>
        </div>
    );
}
