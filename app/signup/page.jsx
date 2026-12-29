"use client";

import { useState } from "react";
import Swal from "sweetalert2";

export default function SignupPage() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    password: "",
  });

  function handleChange(event) {
    const { name, value } = event.target;

    setFormData((previousData) => ({
      ...previousData,
      [name]: value,
    }));
  }

  async function handleSubmit(event) {
    event.preventDefault();

    console.log("Signup data:", formData);

    // TODO: Add your account creation and email functionality here.
    fetch(
      `https://signup-email-alert-server.vercel.app/api/send-email?email=${formData.email}&name=${formData.name}`,
      {
        method: "POST",
      },
    );
    // Success Alert
    await Swal.fire({
      title: "Account Created Successfully!",
      text: "Your account has been created successfully.",
      icon: "success",
      confirmButtonText: "Great!",
      confirmButtonColor: "#315cf5",
    });

    setFormData({
      name: "",
      email: "",
      password: "",
    });
  }

  return (
    <main className="page">
      <section className="signup-card">
        <div className="brand-mark" aria-hidden="true">
          ✉
        </div>

        <p className="eyebrow">GET STARTED TODAY</p>

        <h1>Create your account</h1>

        <p className="subtitle">Join us by filling in your details below.</p>

        <form onSubmit={handleSubmit}>
          <div className="field">
            <label htmlFor="name">Full name</label>
            <input
              id="name"
              name="name"
              type="text"
              placeholder="Enter your full name"
              value={formData.name}
              onChange={handleChange}
              autoComplete="name"
              required
            />
          </div>

          <div className="field">
            <label htmlFor="email">Email address</label>
            <input
              id="email"
              name="email"
              type="email"
              placeholder="you@example.com"
              value={formData.email}
              onChange={handleChange}
              autoComplete="email"
              required
            />
          </div>

          <div className="field">
            <label htmlFor="password">Password</label>
            <input
              id="password"
              name="password"
              type="password"
              placeholder="At least 6 characters"
              value={formData.password}
              onChange={handleChange}
              autoComplete="new-password"
              minLength={6}
              required
            />
            <small>Use at least 6 characters.</small>
          </div>

          <button type="submit">
            Create account <span aria-hidden="true">→</span>
          </button>
        </form>

        <p className="login-text">
          Already have an account? <a href="/login">Log in</a>
        </p>

        <p className="practice-note">
          Practice project · Email alerts are not connected yet.
        </p>
      </section>
    </main>
  );
}
