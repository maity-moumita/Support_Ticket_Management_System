import React, { useState } from "react";
import { api } from "../services/api";

function Login({ onLogin }) {

    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [error, setError] = useState("");
    const [loading, setLoading] = useState(false);

    const handleLogin = async (e) => {
        e.preventDefault();

        setError("");
        setLoading(true);

        try {
            const data = await api("/auth/login", {
                method: "POST",
                body: JSON.stringify({ email, password })
            });

            localStorage.setItem("token", data.token);
            localStorage.setItem("user", JSON.stringify(data.user));

            onLogin();

        } catch (error) {
            setError(error.message);
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="login-page">

            <div className="login-left">

                <div className="brand">
                    <span className="brand-mark" aria-hidden="true">
                        <svg viewBox="0 0 24 24" width="16" height="16">
                            <path
                                d="M12 2l2.4 7.6L22 12l-7.6 2.4L12 22l-2.4-7.6L2 12l7.6-2.4z"
                                fill="currentColor"
                            />
                        </svg>
                    </span>
                    TicketFlow
                </div>

                <div className="login-content">
                    <h1>Support Ticket Management System
                    </h1>

                    <p>
                        Track customer tickets, move them along and
                        resolve issues without losing the thread.
                    </p>
                </div>

                <div className="login-footer">
                    ©2026 TicketFlow. All rights reserved.
                </div>

            </div>

            <div className="login-right">

                <form className="login-form" onSubmit={handleLogin}>

                    <h2>Sign in</h2>

                    <p>Enter your credentials to continue.</p>

                    <label htmlFor="email">Email address</label>

                    <input
                        id="email"
                        type="email"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        placeholder="admin@gmail.com"
                        autoComplete="email"
                        required
                    />

                    <label htmlFor="password">Password</label>

                    <input
                        id="password"
                        type="password"
                        value={password}
                        onChange={(e) => setPassword(e.target.value)}
                        placeholder="Enter your password"
                        autoComplete="current-password"
                        required
                    />

                    {error && <div className="form-error" role="alert">{error}</div>}

                    <button className="pill-btn primary login-btn" disabled={loading}>
                        {loading ? "Signing in…" : "Sign in"}
                    </button>

                    <div className="login-hint">
                        Demo: user1@gmail.com / user12@
                    </div>

                </form>

            </div>

        </div>
    );
}

export default Login;
