"use client";
import React, { useState } from "react";
import Title from "@/components/Title";

const Login = () => {
  const [formData, setFormData] = useState({
    email: "",
    password: "",
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    console.log(formData);
    alert("Login Successful!");
  };

  return (
    <div className="min-h-screen flex flex-col items-center justify-center  px-4">
      <Title>Welcome to Login</Title>

      <form
        onSubmit={handleSubmit}
        className=" shadow-md rounded-lg p-8 w-full max-w-md mt-6"
      >
        <div className="mb-4">
          <label className="block mb-2 font-medium">Email</label>
          <input
            type="email"
            name="email"
            required
            value={formData.email}
            onChange={handleChange}
            className="w-full border px-3 py-2 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-400"
            placeholder="Enter your email"
          />
        </div>

        <div className="mb-6">
          <label className="block mb-2 font-medium">Password</label>
          <input
            type="password"
            name="password"
            required
            value={formData.password}
            onChange={handleChange}
            className="w-full border px-3 py-2 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-400"
            placeholder="Enter your password"
          />
        </div>

        <button
          type="submit"
          className="w-full bg-blue-500 text-white py-2 rounded-md hover:bg-blue-600 transition"
        >
          Login
        </button>

        <p className="text-sm  text-center mt-4">
          <a href="/register" className="text-blue-500  hover:underline">
            Register
          </a>
        </p>
      </form>
    </div>
  );
};

export default Login;
