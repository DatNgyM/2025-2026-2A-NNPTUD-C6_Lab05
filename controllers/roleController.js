const mongoose = require("mongoose");
const Role = require("../schemas/Role");

function isValidId(id) {
  return mongoose.Types.ObjectId.isValid(id) && new mongoose.Types.ObjectId(id).toString() === id;
}

// Create
exports.createRole = async (req, res) => {
  try {
    const role = await Role.create(req.body);
    res.status(201).json(role);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
};

// Get all (bỏ qua đã xóa mềm)
exports.getAllRoles = async (req, res) => {
  try {
    const roles = await Role.find({ isDeleted: false });
    res.json(roles);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// Get by id
exports.getRoleById = async (req, res) => {
  try {
    if (!isValidId(req.params.id)) {
      return res.status(400).json({ error: "Invalid role id" });
    }
    const role = await Role.findOne({
      _id: req.params.id,
      isDeleted: false,
    });
    if (!role) {
      return res.status(404).json({ error: "Role not found" });
    }
    res.json(role);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// Update
exports.updateRole = async (req, res) => {
  try {
    if (!isValidId(req.params.id)) {
      return res.status(400).json({ error: "Invalid role id" });
    }
    const role = await Role.findOneAndUpdate(
      { _id: req.params.id, isDeleted: false },
      req.body,
      { new: true, runValidators: true }
    );
    if (!role) {
      return res.status(404).json({ error: "Role not found" });
    }
    res.json(role);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
};

// Xóa mềm
exports.softDeleteRole = async (req, res) => {
  try {
    if (!isValidId(req.params.id)) {
      return res.status(400).json({ error: "Invalid role id" });
    }
    const role = await Role.findOneAndUpdate(
      { _id: req.params.id, isDeleted: false },
      { isDeleted: true },
      { new: true }
    );
    if (!role) {
      return res.status(404).json({ error: "Role not found" });
    }
    res.json({ message: "Role soft deleted", role });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};
