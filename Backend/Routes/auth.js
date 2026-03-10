const express = require("express");
const router = express.Router();
const User = require("../Models/User");
const { body, validationResult } = require("express-validator");
const bcrypt = require("bcrypt");
var jwt = require("jsonwebtoken");
const fetchuser = require("../Middleware/fetchuser");
const JWT_SECRET = "MEINHOONDON";
// Create a user using POST: /api/auth/create user
router.post(
  "/createuser",
  [
    body("name", "Name is required").notEmpty(),
    body("email", "Enter a valid Email").isEmail(),
    body("password", "Password must be at least 5 characters long").isLength({
      min: 5,
    }),
  ],
  async (req, res) => {
    // Check for validation errors
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({ errors: errors.array() });
    }
    const salt = await bcrypt.genSalt(10);

    const secpass = await bcrypt.hash(req.body.password, salt);
    try {
      // Create a new user
      const user = await User.create({
        name: req.body.name,
        email: req.body.email,
        password: secpass,
      });
      const data = {
        user: {
          id: user._id,
        },
      };
      const authToken = jwt.sign(data, JWT_SECRET);

      res.json({ success: true, authToken });
    } catch (error) {
      //check whether the same email
      console.error(error.message);
      return res.status(400).json({ error: "Email already exists" });
    }
  },
);
//authenticate the user:/login
router.post(
  "/login",
  [
    body("email", "Enter a valid Email").isEmail(),
    body("password", "password cannot be blank").exists(),
  ],
  async (req, res) => {
    let success = false;
    // Check for validation errors
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({success, errors: errors.array() });
    }
    const { email, password } = req.body;
    try {
      let user = await User.findOne({ email });
      if (!user) {
        return res
          .status(400)
          .json({ error: "User doesnt exisis with this email" });
      }
      const passCompare = await bcrypt.compare(password, user.password);
      if (!passCompare) {
       
        return res.status(400).json({success, error: "check your password" });
      }
      const data = {
        user: {
          id: user._id,
        },
      };
      const authToken = jwt.sign(data, JWT_SECRET);
      res.json({ success: true, authToken });
    } catch (error) {
      console.error(error.message);
      return res.status(500).json({success, error: "Internal Server Error" });
    }
  },
);

//get all user details
router.post("/getalluser", fetchuser, async (req, res) => {
  try {
    userId = req.user.id;
    const user = await User.findById(userId).select("-password");
    res.json(user);
  } catch (error) {
    console.error(error.message);
    return res.status(500).json({ error: "Internal Server Error" });
  }
});
module.exports = router;
