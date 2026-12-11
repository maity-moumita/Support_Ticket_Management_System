const Ticket = require("../models/ticket.model");

// Create Ticket
const createTicket = async (req, res) => {
    try {
        const {
            customerName,
            customerEmail,
            subject,
            description,
            priority
        } = req.body;

        if (
            !customerName ||
            !customerEmail ||
            !subject ||
            !description ||
            !priority
        ) {
            return res.status(400).json({
                message: "All fields are required"
            });
        }

        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

        if (!emailRegex.test(customerEmail)) {
            return res.status(400).json({
                message: "Please enter a valid email"
            });
        }

        const ticket = await Ticket.create({
            customerName,
            customerEmail,
            subject,
            description,
            priority,
            status: "Open",
            createdBy: req.user.id
        });

        res.status(201).json({
            message: "Ticket created successfully",
            ticket
        });

    } catch (error) {
        res.status(500).json({
            message: error.message
        });
    }
};


// Get All Tickets
const getTickets = async (req, res) => {
    try {
        const tickets = await Ticket.find({
            createdBy: req.user.id
        }).sort({ createdAt: -1 });

        res.status(200).json({
            message: "Tickets fetched successfully",
            tickets
        });

    } catch (error) {
        res.status(500).json({
            message: error.message
        });
    }
};


// Get Single Ticket
const getTicketById = async (req, res) => {
    try {
        const ticket = await Ticket.findOne({
            _id: req.params.id,
            createdBy: req.user.id
        });

        if (!ticket) {
            return res.status(404).json({
                message: "Ticket not found"
            });
        }

        res.status(200).json({
            message: "Ticket details fetched successfully",
            ticket
        });

    } catch (error) {
        res.status(500).json({
            message: error.message
        });
    }
};


// Update Ticket
const updateTicket = async (req, res) => {
    try {
        const ticket = await Ticket.findOne({
            _id: req.params.id,
            createdBy: req.user.id
        });

        if (!ticket) {
            return res.status(404).json({
                message: "Ticket not found"
            });
        }

        const allowedFields = [
            "customerName",
            "customerEmail",
            "subject",
            "description",
            "priority",
            "status"
        ];

        Object.keys(req.body).forEach((key) => {
            if (allowedFields.includes(key)) {
                ticket[key] = req.body[key];
            }
        });

        await ticket.save();

        res.status(200).json({
            message: "Ticket updated successfully",
            ticket
        });

    } catch (error) {
        res.status(500).json({
            message: error.message
        });
    }
};


// Delete Ticket
const deleteTicket = async (req, res) => {
    try {
        const ticket = await Ticket.findOneAndDelete({
            _id: req.params.id,
            createdBy: req.user.id
        });

        if (!ticket) {
            return res.status(404).json({
                message: "Ticket not found"
            });
        }

        res.status(200).json({
            message: "Ticket deleted successfully"
        });

    } catch (error) {
        res.status(500).json({
            message: error.message
        });
    }
};


module.exports = {
    createTicket,
    getTickets,
    getTicketById,
    updateTicket,
    deleteTicket
};