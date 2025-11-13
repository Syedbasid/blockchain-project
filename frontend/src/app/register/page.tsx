"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import styles from "@register.module.css";


export default function Register() {
    const [formData, setFormData] = useState({ name: "", email: "", password: "", role: "Student" });
    const router = useRouter();

    const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        // Simulate user registration
        console.log("User Registered:", formData);
        router.push("/login");
    };

    return (
        <div className="flex items-center justify-center min-h-screen">
            <form onSubmit={handleSubmit} className="p-6 bg-white rounded shadow-md w-96">
                <h2 className="text-2xl font-bold mb-4">Register</h2>
                <input type="text" name="name" placeholder="Name" className="border p-2 w-full mb-2" onChange={handleChange} required />
                <input type="email" name="email" placeholder="Email" className="border p-2 w-full mb-2" onChange={handleChange} required />
                <input type="password" name="password" placeholder="Password" className="border p-2 w-full mb-2" onChange={handleChange} required />
                <select name="role" className="border p-2 w-full mb-4" onChange={handleChange}>
                    <option value="Student">Student</option>
                    <option value="Institution">Institution</option>
                    <option value="Verifier">Verifier</option>
                </select>
                <button className="bg-green-500 text-white px-4 py-2 w-full">Register</button>
            </form>
        </div>
    );
}