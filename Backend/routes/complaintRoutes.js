const express = require("express");
const router = express.Router();

const auth = require("../middleware/auth");

const {
    addComplaint,
    getComplaints,
    getComplaintById,
    updateComplaint,
    deleteComplaint
} = require("../controllers/complaintController");

// Create Complaint
router.post("/", auth, addComplaint);

// Get All Complaints
router.get("/", auth, getComplaints);

// Get Complaint by ID
router.get("/:id", auth, getComplaintById);

// Update Complaint
router.put("/:id", auth, updateComplaint);

// Delete Complaint
router.delete("/:id", auth, deleteComplaint);

module.exports = router;