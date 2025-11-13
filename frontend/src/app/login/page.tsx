"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import styles from "../styles/login.module.css";


export default function Login() {
    const [formData, setFormData] = useState({ email: "", password: "" });
    const router = useRouter();

    const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        // Simulate authentication
        if (formData.email === "admin@example.com" && formData.password === "password") {
            router.push("/dashboard");
        } else {
            alert("Invalid credentials");
        }
    };

    return (
        <div className="flex items-center justify-center min-h-screen">
            <form onSubmit={handleSubmit} className="p-6 bg-white rounded shadow-md w-96">
                <h2 className="text-2xl font-bold mb-4">Login</h2>
                <input type="email" name="email" placeholder="Email" className="border p-2 w-full mb-2" onChange={handleChange} required />
                <input type="password" name="password" placeholder="Password" className="border p-2 w-full mb-4" onChange={handleChange} required />
                <button className="bg-blue-500 text-white px-4 py-2 w-full">Login</button>
            </form>
        </div>
    );
}