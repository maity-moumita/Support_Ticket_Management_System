import React from "react";

function SummaryCards({ tickets }) {

    const total = tickets.length;
    const count = (key, value) =>
        tickets.filter(ticket => ticket[key] === value).length;

    const status = [
        { label: "Open", value: count("status", "Open"), tone: "sand" },
        { label: "In progress", value: count("status", "In Progress"), tone: "purple" },
        { label: "Resolved", value: count("status", "Resolved"), tone: "green" }
    ];

    const priority = [
        { label: "High", value: count("priority", "High"), tone: "high" },
        { label: "Medium", value: count("priority", "Medium"), tone: "medium" },
        { label: "Low", value: count("priority", "Low"), tone: "green" }
    ];

    const resolved = status[2].value;
    const rate = total ? Math.round((resolved / total) * 100) : 0;
    const width = (value) => (total ? (value / total) * 100 : 0);

    const renderBars = (rows) => (
        <ul className="bars">
            {rows.map(row => (
                <li key={row.label}>
                    <span className="bar-label">{row.label}</span>
                    <span className="bar-track">
                        <span
                            className={`bar-fill ${row.tone}`}
                            style={{ width: `${width(row.value)}%` }}
                        />
                    </span>
                    <span className="bar-value">{row.value}</span>
                </li>
            ))}
        </ul>
    );

    return (
        <div className="summary-grid">

            <article className="stat-card">
                <header>
                    <h3>Status</h3>
                    <span>{total} {total === 1 ? "ticket" : "tickets"}</span>
                </header>
                {renderBars(status)}
            </article>

            <article className="stat-card gauge-card">
                <h3>Resolution rate</h3>

                <div className="gauge">
                    <svg viewBox="0 0 200 108" aria-hidden="true">
                        <path
                            className="gauge-track"
                            d="M 20 100 A 80 80 0 0 1 180 100"
                            pathLength="100"
                        />
                        <path
                            className="gauge-value"
                            d="M 20 100 A 80 80 0 0 1 180 100"
                            pathLength="100"
                            strokeDasharray={`${rate} 100`}
                            style={{ opacity: rate ? 1 : 0 }}
                        />
                    </svg>
                    <strong>{rate}<small>%</small></strong>
                </div>

                <p>{resolved} of {total} resolved</p>
            </article>

            <article className="stat-card">
                <header>
                    <h3>Priority</h3>
                    <span>All tickets</span>
                </header>
                {renderBars(priority)}
            </article>

        </div>
    );
}

export default SummaryCards;
