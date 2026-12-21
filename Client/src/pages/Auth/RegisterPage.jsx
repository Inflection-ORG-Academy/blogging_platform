import React, { useState } from "react";
import { Link } from "react-router";

const RegisterPage = () => {
  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");

  const [errors, setErrors] = useState({});

  const validateFields = () => {
    const newErrors = {};

    // Name Validation
    if (!fullName.trim()) {
      newErrors.fullName = "Full Name is required";
    } else if (fullName.length < 2) {
      newErrors.fullName = "Please provider valid name";
    }

    // Email Validation
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!email.trim().length) {
      newErrors.email = "email is required";
    } else if (!emailPattern.test(email.trim())) {
      newErrors.email = "Please eneter a valid email";
    }

    // Password Validation
    if (!password.trim()) {
      newErrors.password = "Password is required";
    } else if (password.length < 8) {
      newErrors.password = "Password must be at least 8 characters";
    } else if (password !== confirmPassword) {
      newErrors.password = "Password and Confirm Password must be same";
    }

    // Password Validation
    if (!confirmPassword.trim()) {
      newErrors.confirmPassword = "Confirm Password is required";
    } else if (confirmPassword.length < 8) {
      newErrors.confirmPassword =
        "Confirm Password must be at least 8 characters";
    } else if (password !== confirmPassword) {
      newErrors.confirmPassword = "Password and Confirm Password must be same";
    }

    setErrors(newErrors);
  };

  const handleRegister = (e) => {
    e.preventDefault();
    console.log(email, password);

    validateFields();
  };

  return (
    <div className="min-h-screen flex justify-center items-center">
      <form
        onSubmit={handleRegister}
        className="max-w-sm w-[90%] bg-neutral-100 px-10 py-5 rounded-2xl shadow flex flex-col gap-4"
      >
        <div className="text-center mb-5">
          <h1 className="text-2xl font-medium">Create Account</h1>
          <p className="text-sm text-neutral-800">
            Create account to publish articles, comment
          </p>
        </div>

        <div className="flex flex-col gap-1">
          <label className="text-sm">
            Full Name <span className="text-red-500">*</span>
          </label>
          <input
            type="text"
            placeholder="Full Name"
            className="outline-none px-2 py-1 rounded border"
            onChange={(e) => setFullName(e.target.value)}
          />
          {errors.fullName && (
            <p className="text-xs text-red-500">{errors.fullName}</p>
          )}
        </div>
        <div className="flex flex-col gap-1">
          <label className="text-sm">
            E-mail<span className="text-red-500">*</span>
          </label>
          <input
            type="text"
            placeholder="email"
            className="outline-none px-2 py-1 rounded border"
            onChange={(e) => setEmail(e.target.value)}
          />
          {errors.email && (
            <p className="text-xs text-red-500">{errors.email}</p>
          )}
        </div>
        <div className="flex flex-col gap-1">
          <label className="text-sm">
            Password<span className="text-red-500">*</span>
          </label>
          <input
            type="password"
            placeholder="Password"
            className="outline-none px-2 py-1 rounded border"
            onChange={(e) => setPassword(e.target.value)}
          />
          {errors.password && (
            <p className="text-xs text-red-500">{errors.password}</p>
          )}
        </div>
        <div className="flex flex-col gap-1">
          <label className="text-sm">
            Confirm Password<span className="text-red-500">*</span>
          </label>
          <input
            type="password"
            placeholder="Confirm Password"
            className="outline-none px-2 py-1 rounded border"
            onChange={(e) => setConfirmPassword(e.target.value)}
          />
          {errors.confirmPassword && (
            <p className="text-xs text-red-500">{errors.confirmPassword}</p>
          )}
        </div>

        <button
          type="submit"
          className="text-white bg-neutral-800 py-1 rounded transition duration-1000 hover:cursor-pointer hover:bg-neutral-950 hover:shadow"
        >
          Create Account
        </button>

        <p>
          Already have an account?
          <Link to={"/login"} className="text-blue-900">
            Login
          </Link>
        </p>
      </form>
    </div>
  );
};

export default RegisterPage;
