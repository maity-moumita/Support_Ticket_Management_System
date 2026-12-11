import React from "react";

function Header({ active, onNavigate, onCreate, onLogout }) {
    return (
        <header className="topbar">

            <div className="brand">
                <span className="brand-mark" aria-hidden="true">
                    <svg viewBox="0 0 24 24" width="16" height="16">
                        <path
                            d="M12 2l2.4 7.6L22 12l-7.6 2.4L12 22l-2.4-7.6L2 12l7.6-2.4z"
                            fill="currentColor"
                        />
                    </svg>
                </span>
                Supportly
            </div>

            <nav className="pill-nav" aria-label="Main">
                <button
                    className={active === "dashboard" ? "is-active" : ""}
                    onClick={() => onNavigate("dashboard")}
                >
                    Overview
                </button>
                <button
                    className={active === "tickets" ? "is-active" : ""}
                    onClick={() => onNavigate("tickets")}
                >
                    Tickets
                </button>
            </nav>

            <div className="topbar-actions">
                <button className="pill-btn ghost" onClick={onLogout}>
                    Log out
                </button>
                <button className="pill-btn primary" onClick={onCreate}>
                    Create ticket
                </button>
            </div>

        </header>
    );
}

export default Header;
