"use client";
import Link from "next/link";
import styles from "../styles/home.module.css";


export default function Home() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-900 to-gray-800 text-white flex flex-col justify-center items-center p-6">
      
      {/* Hero Section with Glassmorphism Effect */}
      <header className="text-center bg-white bg-opacity-10 backdrop-blur-md p-10 rounded-xl shadow-lg border border-gray-700">
        <h1 className="text-5xl font-bold mb-4 text-blue-400 drop-shadow-lg">
          Blockchain Education System
        </h1>
        <p className="text-lg text-gray-300 max-w-2xl mx-auto">
          Secure, Decentralized, and Transparent Education Record Management.
        </p>
      </header>

      {/* CTA Buttons */}
      <div className="mt-6 flex gap-4">
        <Link href="/login">
          <button className="px-6 py-3 bg-blue-600 hover:bg-blue-500 text-white font-semibold rounded-full shadow-lg transition transform hover:scale-105">
            Login
          </button>
        </Link>
        <Link href="/register">
          <button className="px-6 py-3 bg-green-600 hover:bg-green-500 text-white font-semibold rounded-full shadow-lg transition transform hover:scale-105">
            Register
          </button>
        </Link>
      </div>

      {/* Features Section */}
      <section className="mt-12 grid grid-cols-1 md:grid-cols-3 gap-6 max-w-5xl">
        <FeatureCard 
          title="Decentralized Records" 
          description="Ensure data integrity with blockchain-based record management."
        />
        <FeatureCard 
          title="Instant Verification" 
          description="Employers & institutions can verify credentials instantly."
        />
        <FeatureCard 
          title="Secure & Private" 
          description="Your data is encrypted and stored securely on the blockchain."
        />
      </section>

      {/* Footer */}
      <footer className="mt-12 text-gray-400">
        <p>© 2025 Blockchain Education System. All Rights Reserved.</p>
      </footer>
    </div>
  );
}

const FeatureCard = ({ title, description }: { title: string; description: string }) => (
  <div className="bg-white bg-opacity-10 backdrop-blur-md p-6 rounded-xl shadow-lg border border-gray-700 transition transform hover:scale-105">
    <h3 className="text-xl font-bold text-blue-300">{title}</h3>
    <p className="text-gray-300 mt-2">{description}</p>
  </div>
);