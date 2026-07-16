const User = require("../models/User");
const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");

// ===============================
// Register User
// ===============================
const register = async (req, res) => {

    try {

        const { name, phone, email, password, role } = req.body;

        // Check required fields
        if (!name || !phone || !email || !password) {
            return res.status(400).json({
                success: false,
                message: "Please fill all fields."
            });
        }

        // Check if user already exists
        const existingUser = await User.findOne({
            $or: [
                { email: email },
                { phone: phone }
            ]
        });

        if (existingUser) {
            return res.status(400).json({
                success: false,
                message: "User already exists."
            });
        }

        // Encrypt password
        const hashedPassword = await bcrypt.hash(password, 10);

        // Create user
        const user = await User.create({

            name,
            phone,
            email,

            password: hashedPassword,

            role: role || "villager"

        });

        res.status(201).json({

            success: true,

            message: "Registration Successful",

            user

        });

    } catch (error) {

        console.log(error);

        res.status(500).json({

            success: false,

            message: "Server Error"

        });

    }

};

// ===============================
// Login User
// ===============================
const login = async (req, res) => {

    try {

        const { email, password } = req.body;

        if (!email || !password) {

            return res.status(400).json({

                success: false,

                message: "Please enter email and password"

            });

        }

        // Find user
        const user = await User.findOne({ email });

        if (!user) {

            return res.status(400).json({

                success: false,

                message: "User not found"

            });

        }

        // Compare Password
        const match = await bcrypt.compare(password, user.password);

        if (!match) {

            return res.status(400).json({

                success: false,

                message: "Invalid Password"

            });

        }

        // Generate JWT Token
        const token = jwt.sign(

            {

                id: user._id,

                role: user.role

            },

            process.env.JWT_SECRET,

            {

                expiresIn: "7d"

            }

        );

        res.status(200).json({

            success: true,

            message: "Login Successful",

            token,

            user: {

                id: user._id,

                name: user.name,

                email: user.email,

                phone: user.phone,

                role: user.role

            }

        });

    } catch (error) {

        console.log(error);

        res.status(500).json({

            success: false,

            message: "Server Error"

        });

    }

};

module.exports = {

    register,

    login

};