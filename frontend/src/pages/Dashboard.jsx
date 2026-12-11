import React, { useEffect, useRef, useState } from "react";

import { api } from "../services/api";

import Header from "../components/Header";
import SummaryCards from "../components/SummaryCards";
import TicketTable from "../components/TicketTable";
import TicketModal from "../components/TicketModal";

const getUser = () => {
    try {
        return JSON.parse(localStorage.getItem("user")) || {};
    } catch {
        return {};
    }
};

const getGreeting = () => {
    const hour = new Date().getHours();
    if (hour < 12) return "Good morning";
    if (hour < 18) return "Good afternoon";
    return "Good evening";
};

function Dashboard({ onLogout }) {

    const [tickets, setTickets] = useState([]);
    const [filter, setFilter] = useState("All");
    const [view, setView] = useState("dashboard");
    const [showModal, setShowModal] = useState(false);
    const [selectedTicket, setSelectedTicket] = useState(null);
    const [ticketToDelete, setTicketToDelete] = useState(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");

    const ticketsRef = useRef(null);

    const user = getUser();
    const rawName = user.name || (user.email ? user.email.split("@")[0] : "Admin");
    const firstName = rawName.charAt(0).toUpperCase() + rawName.slice(1);

    const fetchTickets = async () => {
        try {
            setLoading(true);
            const data = await api("/tickets");
            setTickets(data.tickets);
            setError("");
        } catch (error) {
            setError(error.message);
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchTickets();
    }, []);

    // Close whichever dialog is open with Escape
    useEffect(() => {
        const onKey = (e) => {
            if (e.key !== "Escape") return;
            setSelectedTicket(null);
            setTicketToDelete(null);
        };
        window.addEventListener("keydown", onKey);
        return () => window.removeEventListener("keydown", onKey);
    }, []);

    const navigate = (target) => {
        setView(target);
        if (target === "dashboard") {
            setFilter("All");
            window.scrollTo({ top: 0, behavior: "smooth" });
        } else {
            ticketsRef.current?.scrollIntoView({ behavior: "smooth", block: "start" });
        }
    };

    // Throws on failure so the modal can show the error next to the form
    const createTicket = async (form) => {
        const data = await api("/tickets", {
            method: "POST",
            body: JSON.stringify(form)
        });

        setTickets(prev => [data.ticket, ...prev]);
        setShowModal(false);
    };

    const updateStatus = async (id, status) => {
        try {
            const data = await api(`/tickets/${id}`, {
                method: "PUT",
                body: JSON.stringify({ status })
            });

            setTickets(prev =>
                prev.map(ticket =>
                    ticket._id === id ? data.ticket : ticket
                )
            );
        } catch (error) {
            setError(error.message);
            fetchTickets();
        }
    };

    const confirmDelete = async () => {
        const id = ticketToDelete._id;
        setTicketToDelete(null);

        try {
            await api(`/tickets/${id}`, {
                method: "DELETE"
            });

            setTickets(prev =>
                prev.filter(ticket => ticket._id !== id)
            );
        } catch (error) {
            setError(error.message);
        }
    };

    const filteredTickets = filter === "All"
        ? tickets
        : tickets.filter(ticket => ticket.status === filter);

    const open = tickets.filter(t => t.status === "Open").length;
    const inProgress = tickets.filter(t => t.status === "In Progress").length;
    const waiting = open + inProgress;

    let headline = "Your queue is clear.";
    if (loading) {
        headline = "Checking your queue…";
    } else if (waiting > 0) {
        headline = `${waiting} ${waiting === 1 ? "ticket is" : "tickets are"} waiting on you.`;
    }

    const filterLabels = {
        "All": "All",
        "Open": "Open",
        "In Progress": "In progress",
        "Resolved": "Resolved"
    };

    return (
        <div className="app">

            <div className="stage">

                <Header
                    active={view}
                    onNavigate={navigate}
                    onCreate={() => setShowModal(true)}
                    onLogout={onLogout}
                />

                <section className="hero">

                    <p className="hero-kicker">
                        {getGreeting()}, {firstName}
                        <span className="hero-date">
                            {new Date().toLocaleDateString("en-US", {
                                weekday: "long",
                                day: "numeric",
                                month: "long"
                            })}
                        </span>
                    </p>

                    <h1>{headline}</h1>

                    <p className="hero-sub">
                        Review new requests, move them along and close them out.
                    </p>

                    <div className="hero-actions">
                        <button className="pill-btn primary" onClick={() => setShowModal(true)}>
                            Create ticket
                        </button>
                        <button className="pill-btn glass" onClick={() => navigate("tickets")}>
                            View tickets
                        </button>
                    </div>

                    <div className="hero-badge" aria-hidden="true">
                        <strong>{open}</strong>
                        <span>open</span>
                    </div>

                </section>

                <SummaryCards tickets={tickets} />

            </div>

            <main className="tickets-wrap">

                <section className="tickets-section" ref={ticketsRef}>

                    <div className="section-heading">
                        <div>
                            <h2>Support tickets</h2>
                            <p>View and manage all customer requests.</p>
                        </div>

                        <span className="ticket-count">
                            {filteredTickets.length} {filteredTickets.length === 1 ? "ticket" : "tickets"}
                        </span>
                    </div>

                    <div className="filter-tabs" role="tablist" aria-label="Filter by status">
                        {["All", "Open", "In Progress", "Resolved"].map(status => (
                            <button
                                key={status}
                                role="tab"
                                aria-selected={filter === status}
                                className={filter === status ? "filter-active" : ""}
                                onClick={() => setFilter(status)}
                            >
                                {filterLabels[status]}
                            </button>
                        ))}
                    </div>

                    {error && (
                        <div className="error-message" role="alert">
                            {error}
                            <button onClick={fetchTickets}>Try again</button>
                        </div>
                    )}

                    <TicketTable
                        tickets={filteredTickets}
                        loading={loading}
                        onView={setSelectedTicket}
                        onDelete={setTicketToDelete}
                        onStatusChange={updateStatus}
                    />

                </section>

            </main>

            {showModal && (
                <TicketModal
                    onClose={() => setShowModal(false)}
                    onSubmit={createTicket}
                />
            )}

            {selectedTicket && (
                <div
                    className="modal-overlay"
                    onMouseDown={(e) => e.target === e.currentTarget && setSelectedTicket(null)}
                >
                    <div className="modal detail-modal" role="dialog" aria-modal="true" aria-labelledby="detail-title">

                        <div className="modal-header">
                            <h2 id="detail-title">{selectedTicket.subject}</h2>

                            <button
                                className="close-btn"
                                onClick={() => setSelectedTicket(null)}
                                aria-label="Close"
                            >
                                ×
                            </button>
                        </div>

                        <dl className="detail-grid">
                            <div>
                                <dt>Ticket</dt>
                                <dd>#{selectedTicket._id.slice(-6).toUpperCase()}</dd>
                            </div>
                            <div>
                                <dt>Created</dt>
                                <dd>{new Date(selectedTicket.createdAt).toLocaleString()}</dd>
                            </div>
                            <div>
                                <dt>Customer</dt>
                                <dd>{selectedTicket.customerName}</dd>
                            </div>
                            <div>
                                <dt>Email</dt>
                                <dd>{selectedTicket.customerEmail}</dd>
                            </div>
                            <div>
                                <dt>Priority</dt>
                                <dd>
                                    <span className={`priority ${selectedTicket.priority.toLowerCase()}`}>
                                        {selectedTicket.priority}
                                    </span>
                                </dd>
                            </div>
                            <div>
                                <dt>Status</dt>
                                <dd>{selectedTicket.status}</dd>
                            </div>
                        </dl>

                        <div className="description-box">
                            <strong>Description</strong>
                            <p>{selectedTicket.description}</p>
                        </div>

                        <button
                            className="pill-btn primary full-btn"
                            onClick={() => setSelectedTicket(null)}
                        >
                            Close
                        </button>

                    </div>
                </div>
            )}

            {ticketToDelete && (
                <div
                    className="modal-overlay"
                    onMouseDown={(e) => e.target === e.currentTarget && setTicketToDelete(null)}
                >
                    <div className="modal confirm-modal" role="alertdialog" aria-modal="true" aria-labelledby="delete-title">

                        <h2 id="delete-title">Delete this ticket?</h2>
                        <p className="confirm-text">
                            “{ticketToDelete.subject}” from {ticketToDelete.customerName} will be removed permanently.
                        </p>

                        <div className="modal-actions">
                            <button className="cancel-btn" onClick={() => setTicketToDelete(null)}>
                                Cancel
                            </button>
                            <button className="pill-btn danger" onClick={confirmDelete}>
                                Delete ticket
                            </button>
                        </div>

                    </div>
                </div>
            )}

        </div>
    );
}

export default Dashboard;
