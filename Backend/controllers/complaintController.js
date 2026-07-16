const Complaint = require("../models/Complaint");

// ======================================
// Add Complaint
// ======================================

const addComplaint = async (req, res) => {

    try {

        const { title, description, category } = req.body;

        const complaint = await Complaint.create({

            title,
            description,
            category,

            image: req.file ? req.file.filename : "",

            user: req.user.id,

            status: "Pending"

        });

        res.status(201).json({

            success: true,

            message: "Complaint Submitted Successfully",

            complaint

        });

    } catch (error) {

        console.log(error);

        res.status(500).json({

            success: false,

            message: "Server Error"

        });

    }

};

// ======================================
// Get All Complaints
// ======================================

const getComplaints = async (req, res) => {

    try {

        let complaints;

        if (req.user.role === "panchayat") {

            complaints = await Complaint.find()
                .populate("user", "name phone email");

        } else {

            complaints = await Complaint.find({
                user: req.user.id
            });

        }

        res.status(200).json({

            success: true,

            count: complaints.length,

            complaints

        });

    } catch (error) {

        console.log(error);

        res.status(500).json({

            success: false,

            message: "Server Error"

        });

    }

};

// ======================================
// Get Complaint By ID
// ======================================

const getComplaintById = async (req, res) => {

    try {

        const complaint = await Complaint.findById(req.params.id)
            .populate("user", "name email phone");

        if (!complaint) {

            return res.status(404).json({

                success: false,

                message: "Complaint Not Found"

            });

        }

        res.status(200).json({

            success: true,

            complaint

        });

    } catch (error) {

        console.log(error);

        res.status(500).json({

            success: false,

            message: "Server Error"

        });

    }

};

// ======================================
// Update Complaint
// ======================================

const updateComplaint = async (req, res) => {

    try {

        const complaint = await Complaint.findById(req.params.id);

        if (!complaint) {

            return res.status(404).json({

                success: false,

                message: "Complaint Not Found"

            });

        }

        complaint.title =
            req.body.title || complaint.title;

        complaint.description =
            req.body.description || complaint.description;

        complaint.category =
            req.body.category || complaint.category;

        complaint.status =
            req.body.status || complaint.status;

        await complaint.save();

        res.status(200).json({

            success: true,

            message: "Complaint Updated",

            complaint

        });

    } catch (error) {

        console.log(error);

        res.status(500).json({

            success: false,

            message: "Server Error"

        });

    }

};

// ======================================
// Delete Complaint
// ======================================

const deleteComplaint = async (req, res) => {

    try {

        const complaint = await Complaint.findById(req.params.id);

        if (!complaint) {

            return res.status(404).json({

                success: false,

                message: "Complaint Not Found"

            });

        }

        await Complaint.findByIdAndDelete(req.params.id);

        res.status(200).json({

            success: true,

            message: "Complaint Deleted Successfully"

        });

    } catch (error) {

        console.log(error);

        res.status(500).json({

            success: false,

            message: "Server Error"

        });

    }

};

// ======================================

module.exports = {

    addComplaint,

    getComplaints,

    getComplaintById,

    updateComplaint,

    deleteComplaint

};