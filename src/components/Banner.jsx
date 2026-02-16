"use client";
import { useRouter } from "next/navigation";
import React from "react";

const Banner = () => {
  const router = useRouter();

  const handleBtn = () => {
    const password = prompt("Enter your password");
    if (password == "1234") {
      router.push("/dashboard");
    }
  };

  return (
    <>
      {/* Hero Section */}
      <section className="min-h-screen flex flex-col justify-center items-center text-center px-6 bg-linear-60 to-sky-100 text-white">
        <h1 className="text-5xl md:text-6xl font-extrabold mb-6 animate-pulse">
          Welcome to Dev Story 🚀
        </h1>
        <p className="max-w-2xl text-lg md:text-xl mb-8 opacity-90">
          Share your development journey, inspire others, and grow together as
          a developer community.
        </p>

        <button
          onClick={handleBtn}
          className="px-8 py-3 bg-white text-blue-600 font-semibold cursor-pointer rounded-full shadow-lg hover:scale-105 transition-transform duration-300"
        >
          Share Your Story
        </button>
      </section>

    
    </>
  );
};

export default Banner;
