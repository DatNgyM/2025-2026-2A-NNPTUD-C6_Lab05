const mongoose = require("mongoose");
const User = require("../schemas/User");

function isValidId(id) {
  return mongoose.Types.ObjectId.isValid(id) && new mongoose.Types.ObjectId(id).toString() === id;
}

// Create
exports.createUser = async (req, res) => {
  try {
    const user = await User.create(req.body);
    res.status(201).json(user);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
};

// Get all (bỏ qua đã xóa mềm)
exports.getAllUsers = async (req, res) => {
  try {
    const users = await User.find({ isDeleted: false }).populate("role");
    res.json(users);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// Get by id
exports.getUserById = async (req, res) => {
  try {
    if (!isValidId(req.params.id)) {
      return res.status(400).json({ error: "Invalid user id" });
    }
    const user = await User.findOne({
      _id: req.params.id,
      isDeleted: false,
    }).populate("role");
    if (!user) {
      return res.status(404).json({ error: "User not found" });
    }
    res.json(user);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// Update
exports.updateUser = async (req, res) => {
  try {
    if (!isValidId(req.params.id)) {
      return res.status(400).json({ error: "Invalid user id" });
    }
    const user = await User.findOneAndUpdate(
      { _id: req.params.id, isDeleted: false },
      req.body,
      { new: true, runValidators: true }
    ).populate("role");
    if (!user) {
      return res.status(404).json({ error: "User not found" });
    }
    res.json(user);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
};

// Xóa mềm
exports.softDeleteUser = async (req, res) => {
  try {
    if (!isValidId(req.params.id)) {
      return res.status(400).json({ error: "Invalid user id" });
    }
    const user = await User.findOneAndUpdate(
      { _id: req.params.id, isDeleted: false },
      { isDeleted: true },
      { new: true }
    );
    if (!user) {
      return res.status(404).json({ error: "User not found" });
    }
    res.json({ message: "User soft deleted", user });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// POST /enable: email + username đúng thì set status = true
exports.enableUser = async (req, res) => {
  try {
    const { email, username } = req.body;
    if (!email || !username) {
      return res.status(400).json({
        error: "email and username are required",
      });
    }
    const user = await User.findOneAndUpdate(
      { email, username, isDeleted: false },
      { status: true },
      { new: true }
    ).populate("role");
    if (!user) {
      return res.status(404).json({
        error: "User not found or email/username incorrect",
      });
    }
    res.json({ message: "User enabled", user });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// POST /disable: email + username đúng thì set status = false
exports.disableUser = async (req, res) => {
  try {
    const { email, username } = req.body;
    if (!email || !username) {
      return res.status(400).json({
        error: "email and username are required",
      });
    }
    const user = await User.findOneAndUpdate(
      { email, username, isDeleted: false },
      { status: false },
      { new: true }
    ).populate("role");
    if (!user) {
      return res.status(404).json({
        error: "User not found or email/username incorrect",
      });
    }
    res.json({ message: "User disabled", user });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};
