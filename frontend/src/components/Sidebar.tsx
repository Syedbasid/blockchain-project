import Link from "next/link";

export default function Sidebar() {
    return (
        <aside className="sidebar">
            <nav className="flex flex-col space-y-4">
                <Link href="/dashboard" className="block p-2 hover:bg-gray-700 rounded">Dashboard</Link>
                <Link href="/upload" className="block p-2 hover:bg-gray-700 rounded">Upload Record</Link>
                <Link href="/records" className="block p-2 hover:bg-gray-700 rounded">My Records</Link>
                <Link href="/verification" className="block p-2 hover:bg-gray-700 rounded">Verify Records</Link>
            </nav>
        </aside>
    );
}
