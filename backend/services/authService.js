const jwt = require('jsonwebtoken');
const User = require('../models/User');

const generateToken = (id) =>
  jwt.sign({ id }, process.env.JWT_SECRET, {
    expiresIn: '30d',
  });

const formatAuthUser = (user) => ({
  _id: user._id,
  username: user.username,
  createdAt: user.createdAt,
  token: generateToken(user._id),
});

const formatProfile = (user) => ({
  _id: user._id,
  username: user.username,
  createdAt: user.createdAt,
});

const registerUser = async ({ username, password }) => {
  const userExists = await User.findOne({ username });

  if (userExists) {
    const error = new Error('User already exists');
    error.statusCode = 400;
    throw error;
  }

  const user = await User.create({ username, password });
  return formatAuthUser(user);
};

const loginUser = async ({ username, password }) => {
  const user = await User.findOne({ username });

  if (!user || !(await user.matchPassword(password))) {
    const error = new Error('Invalid username or password');
    error.statusCode = 401;
    throw error;
  }

  return formatAuthUser(user);
};

const getUserProfile = async (userId) => {
  const user = await User.findById(userId);

  if (!user) {
    const error = new Error('User not found');
    error.statusCode = 404;
    throw error;
  }

  return formatProfile(user);
};

const getUsers = async () => User.find({}, '_id username createdAt').sort({ createdAt: -1 });

const deleteUser = async (userId) => {
  const user = await User.findById(userId);

  if (!user) {
    const error = new Error('User not found');
    error.statusCode = 404;
    throw error;
  }

  await user.deleteOne();

  return {
    message: 'User deleted successfully',
    deletedUserId: userId,
  };
};

module.exports = {
  registerUser,
  loginUser,
  getUserProfile,
  getUsers,
  deleteUser,
};
