const express = require('express');
const {
  registerUser,
  loginUser,
  getUserProfile,
  getUsers,
  deleteUser,
} = require('../controllers/authController');
const { protect } = require('../middleware/authMiddleware');

const router = express.Router();

router.post('/register', registerUser);
router.post('/login', loginUser);
router.get('/profile', protect, getUserProfile);
router.get('/users', protect, getUsers);
router.delete('/users/:id', protect, deleteUser);

module.exports = router;
