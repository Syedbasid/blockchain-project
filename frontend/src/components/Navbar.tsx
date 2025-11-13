import Link from "next/link";
import { useRouter } from "next/router";
import { getToken, logoutUser } from '../utils/auth';
import { useState, useEffect } from "react";

export default function Navbar() {
    const router = useRouter();
    const [isAuthenticated, setIsAuthenticated] = useState(false);

    useEffect(() => {
        if (getToken()) {
            setIsAuthenticated(true);
        }
    }, []);

    const handleLogout = () => {
        logoutUser();
        setIsAuthenticated(false);
        router.push("/login");
    };

    return (
        <nav className="navbar">
            <div className="flex justify-between items-center w-full px-6 py-4 bg-white shadow-md">
                <Link href="/">
                    <h1 className="text-xl font-bold cursor-pointer">EduBlock</h1>
                </Link>
                <div>
                    {isAuthenticated ? (
                        <button onClick={handleLogout} className="btn-secondary">
                            Logout
                        </button>
                    ) : (
                        <Link href="/login">
                            <button className="btn-primary">Login</button>
                        </Link>
                    )}
                </div>
            </div>
        </nav>
    );
}
