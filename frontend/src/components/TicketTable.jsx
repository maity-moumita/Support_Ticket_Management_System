import React from "react";

const slug = (value) => value.toLowerCase().replace(/\s+/g, "-");

function TicketTable({
    tickets,
    onView,
    onDelete,
    onStatusChange,
    loading
}) {

    if (loading) {
        return <div className="empty-state">Loading tickets…</div>;
    }

    return (
        <div className="table-wrapper">

            <table>
                <thead>
                    <tr>
                        <th>Ticket</th>
                        <th>Customer</th>
                        <th>Subject</th>
                        <th>Priority</th>
                        <th>Status</th>
                        <th>Created</th>
                        <th><span className="sr-only">Actions</span></th>
                    </tr>
                </thead>

                <tbody>

                    {tickets.length === 0 ? (
                        <tr>
                            <td colSpan="7">
                                <div className="empty-state">
                                    No tickets here yet. Create one to get started.
                                </div>
                            </td>
                        </tr>
                    ) : (
                        tickets.map(ticket => (
                            <tr key={ticket._id}>

                                <td className="ticket-id">
                                    #{ticket._id.slice(-6).toUpperCase()}
                                </td>

                                <td>
                                    <strong>{ticket.customerName}</strong>
                                    <small>{ticket.customerEmail}</small>
                                </td>

                                <td className="subject-cell">{ticket.subject}</td>

                                <td>
                                    <span className={`priority ${slug(ticket.priority)}`}>
                                        {ticket.priority}
                                    </span>
                                </td>

                                <td>
                                    <select
                                        className={`status-select ${slug(ticket.status)}`}
                                        value={ticket.status}
                                        aria-label={`Status for ticket ${ticket.subject}`}
                                        onChange={(e) =>
                                            onStatusChange(ticket._id, e.target.value)
                                        }
                                    >
                                        <option value="Open">Open</option>
                                        <option value="In Progress">In progress</option>
                                        <option value="Resolved">Resolved</option>
                                    </select>
                                </td>

                                <td className="date-cell">
                                    {new Date(ticket.createdAt).toLocaleDateString()}
                                </td>

                                <td>
                                    <div className="action-buttons">

                                        <button
                                            className="icon-btn view-action"
                                            onClick={() => onView(ticket)}
                                            title="View details"
                                            aria-label="View details"
                                        >
                                            <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                                                <path d="M7 17L17 7M8 7h9v9" />
                                            </svg>
                                        </button>

                                        <button
                                            className="icon-btn delete-action"
                                            onClick={() => onDelete(ticket)}
                                            title="Delete ticket"
                                            aria-label="Delete ticket"
                                        >
                                            <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                                                <path d="M4 7h16M10 11v6M14 11v6M6 7l1 12h10l1-12M9 7V4h6v3" />
                                            </svg>
                                        </button>

                                    </div>
                                </td>

                            </tr>
                        ))
                    )}

                </tbody>
            </table>

        </div>
    );
}

export default TicketTable;
