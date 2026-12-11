import React, { useEffect, useState } from "react";

function TicketModal({ onClose, onSubmit }) {

    const [form, setForm] = useState({
        customerName: "",
        customerEmail: "",
        subject: "",
        description: "",
        priority: "Medium"
    });

    const [error, setError] = useState("");
    const [submitting, setSubmitting] = useState(false);

    useEffect(() => {
        const onKey = (e) => e.key === "Escape" && onClose();
        window.addEventListener("keydown", onKey);
        return () => window.removeEventListener("keydown", onKey);
    }, [onClose]);

    const handleChange = (e) => {
        setForm({
            ...form,
            [e.target.name]: e.target.value
        });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();

        if (Object.values(form).some(value => !value.trim())) {
            setError("Fill in every field to create the ticket.");
            return;
        }

        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

        if (!emailRegex.test(form.customerEmail)) {
            setError("Enter a valid email address, like name@example.com.");
            return;
        }

        setError("");
        setSubmitting(true);

        try {
            await onSubmit(form);
        } catch (err) {
            setError(err.message);
            setSubmitting(false);
        }
    };

    return (
        <div className="modal-overlay" onMouseDown={(e) => e.target === e.currentTarget && onClose()}>

            <div className="modal" role="dialog" aria-modal="true" aria-labelledby="create-title">

                <div className="modal-header">
                    <h2 id="create-title">Create ticket</h2>

                    <button className="close-btn" onClick={onClose} aria-label="Close">
                        ×
                    </button>
                </div>

                <form onSubmit={handleSubmit} noValidate>

                    <label htmlFor="customerName">Customer name</label>
                    <input
                        id="customerName"
                        name="customerName"
                        value={form.customerName}
                        onChange={handleChange}
                        placeholder="Enter customer name"
                        autoFocus
                    />

                    <label htmlFor="customerEmail">Customer email</label>
                    <input
                        id="customerEmail"
                        name="customerEmail"
                        type="email"
                        value={form.customerEmail}
                        onChange={handleChange}
                        placeholder="Enter email address"
                    />

                    <label htmlFor="subject">Subject</label>
                    <input
                        id="subject"
                        name="subject"
                        value={form.subject}
                        onChange={handleChange}
                        placeholder="Enter ticket subject"
                    />

                    <label htmlFor="description">Description</label>
                    <textarea
                        id="description"
                        name="description"
                        value={form.description}
                        onChange={handleChange}
                        placeholder="Describe the issue…"
                        rows="4"
                    />

                    <label htmlFor="priority">Priority</label>
                    <select
                        id="priority"
                        name="priority"
                        value={form.priority}
                        onChange={handleChange}
                    >
                        <option value="Low">Low</option>
                        <option value="Medium">Medium</option>
                        <option value="High">High</option>
                    </select>

                    {error && <p className="form-error" role="alert">{error}</p>}

                    <div className="modal-actions">
                        <button
                            type="button"
                            className="cancel-btn"
                            onClick={onClose}
                        >
                            Cancel
                        </button>

                        <button type="submit" className="pill-btn primary" disabled={submitting}>
                            {submitting ? "Creating…" : "Create ticket"}
                        </button>
                    </div>

                </form>

            </div>

        </div>
    );
}

export default TicketModal;
