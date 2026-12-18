import React from "react";
import { Link } from "react-router";

const RegisterPage = () => {
  return (
    <div className="min-h-screen flex justify-center items-center">
      <form className="max-w-sm w-[90%] bg-neutral-100 px-10 py-5 rounded-2xl shadow flex flex-col gap-4">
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
          />
        </div>
        <div className="flex flex-col gap-1">
          <label className="text-sm">
            E-mail<span className="text-red-500">*</span>
          </label>
          <input
            type="email"
            placeholder="email"
            className="outline-none px-2 py-1 rounded border"
          />
        </div>
        <div className="flex flex-col gap-1">
          <label className="text-sm">
            Password<span className="text-red-500">*</span>
          </label>
          <input
            type="password"
            placeholder="Password"
            className="outline-none px-2 py-1 rounded border"
          />
        </div>
        <div className="flex flex-col gap-1">
          <label className="text-sm">
            Confirm Password<span className="text-red-500">*</span>
          </label>
          <input
            type="password"
            placeholder="Confirm Password"
            className="outline-none px-2 py-1 rounded border"
          />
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
