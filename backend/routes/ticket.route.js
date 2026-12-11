const express = require("express");
const router = express.Router();

const protect = require("../middleware/auth.middleware");

const {
    createTicket,
    getTickets,
    getTicketById,
    updateTicket,
    deleteTicket
} = require("../controllers/ticket.controller");

// All routes below require authentication
router.use(protect);

router.post("/", createTicket);

router.get("/", getTickets);

router.get("/:id", getTicketById);

router.put("/:id", updateTicket);

router.delete("/:id", deleteTicket);

module.exports = router;