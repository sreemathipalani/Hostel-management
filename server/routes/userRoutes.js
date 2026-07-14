const express = require("express");
const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");

const router = express.Router();

const User = require("../models/user");


// REGISTER

router.post("/register", async (req, res) => {

  try {

    const {
      name,
      email,
      password,
      department,
      year,
    } = req.body;

    const userExists =
      await User.findOne({ email });

    if (userExists) {
      return res.status(400).json({
        message: "Email already exists",
      });
    }

    const hashedPassword =
      await bcrypt.hash(password, 10);

    const user = await User.create({

      name,
      email,
      password: hashedPassword,
      department,
      year,

    });

    res.status(201).json(user);

  } catch (err) {

    res.status(500).json({
      message: err.message,
    });

  }

});


// LOGIN

router.post("/login", async (req, res) => {

  try {

    const { email, password } = req.body;

    const user =
      await User.findOne({ email });

    if (
      !user ||
      !(await bcrypt.compare(password, user.password))
    ) {

      return res.status(401).json({
        message: "Invalid Email or Password",
      });

    }

    const token = jwt.sign(
      { id: user._id },
      process.env.JWT_SECRET,
      { expiresIn: "1d" }
    );

    res.json({
      token,
      user,
    });

  } catch (err) {

    res.status(500).json({
      message: err.message,
    });

  }

});


// GET ALL USERS

router.get("/", async (req, res) => {

  const users = await User.find();

  res.json(users);

});


// DELETE USER

router.delete("/:id", async (req, res) => {

  await User.findByIdAndDelete(req.params.id);

  res.json({
    message: "Deleted Successfully",
  });

});


// UPDATE USER

router.put("/:id", async (req, res) => {

  const updatedUser =
    await User.findByIdAndUpdate(

      req.params.id,

      req.body,

      { new: true }

    );

  res.json(updatedUser);

});

module.exports = router;