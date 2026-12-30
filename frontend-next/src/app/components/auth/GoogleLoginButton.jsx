
"use client";

import { useState } from "react";

export default function GoogleLoginButton() {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  async function handleGoogleLogin() {
    setLoading(true);
    setError("");

    try {
      const response = await fetch(
        "http://localhost:8000/api/accounts/csrf/",
        {
          method: "GET",
          credentials: "include",
        }
      );

      if (!response.ok) {
        throw new Error("Could not initialize CSRF protection");
      }

      const csrfCookie = document.cookie
        .split("; ")
        .find((cookie) => cookie.startsWith("csrftoken="));

      if (!csrfCookie) {
        throw new Error("CSRF cookie not found");
      }

      const csrfToken = decodeURIComponent(
        csrfCookie.split("=")[1]
      );

      const form = document.createElement("form");

      form.method = "POST";
      form.action =
        "http://localhost:8000/accounts/google/login/";

      const csrfInput = document.createElement("input");

      csrfInput.type = "hidden";
      csrfInput.name = "csrfmiddlewaretoken";
      csrfInput.value = csrfToken;

      form.appendChild(csrfInput);
      document.body.appendChild(form);

      // 4. Submit the form.
      // The browser follows Django's redirect to Google.
      form.submit();

    } catch (err) {
      setError(err.message);
      setLoading(false);
    }
  }

  return (
    <div>
      <button
        type="button"
        onClick={handleGoogleLogin}
        disabled={loading}
      >
        {"Continue with Google"}
      </button>

      {error && <p>{error}</p>}
    </div>
  );
}
