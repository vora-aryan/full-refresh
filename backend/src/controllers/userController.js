const userModel = require("../models/userModel");
const { genertateHashPassword, comparePassword } = require("../util/password");

async function registerUser(req, res) {
  try {
    let { username, email, password } = req.body;
    if (!username || !email || !password) {
      res.status(400).json({ error: "All fields are required" });
      return;
    }

    password = await genertateHashPassword(password);
    const user = await userModel.create({ username, email, password });
    res.json({ msg: "User registered", user: user });
    return;
  } catch (error) {
    res.status(400).json({ error: error.message || "Error registering user" });
  }
}

async function getAllUser(req, res) {
  try {
    const users = await userModel.find({});
    res.json({ users: users });
    return;
  } catch (error) {
    res.status(400).json({ error: err.message });
  }
}

function updateUser(req, res) {
  res.json({ msg: "User updated" });
  return;
}

function deleteUser(req, res) {
  res.json({ msg: "User deleted" });
  return;
}

async function loginUser(req, res) {
  const { email, password } = req.body;
  if (!email || !password) {
    res.status(400).json({ error: "Email and password are required" });
    return;
  }
  try {
    const doesEmailExist = await userModel.findOne({ email: email });
    if (!doesEmailExist) {
      res.status(400).json({ error: "Invalid email or password" });
      return;
    }
    if (doesEmailExist) {
      const isValidUser = await comparePassword(
        password,
        doesEmailExist.password
      );
      if (!isValidUser) {
        res.status(400).json({ error: "Invalid email or password" });
        return;
      }

      res.json({ msg: "User logged in", user: doesEmailExist });
      return;
    }
  } catch (error) {
    res.status(400).json({ error: error.message || "Error logging in user" });
  }

  return;
}

function logoutUser(req, res) {
  res.json({ msg: "User logged out" });
  return;
}

module.exports = {
  registerUser,
  getAllUser,
  updateUser,
  deleteUser,
  loginUser,
  logoutUser,
};
