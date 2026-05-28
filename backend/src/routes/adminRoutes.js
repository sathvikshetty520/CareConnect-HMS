const express = require("express");
const adminController = require("../controllers/adminController");
const { protect, restrictTo } = require("../middleware/auth");

const router = express.Router();

router.use(protect, restrictTo("admin"));

/**
 * @swagger
 * /api/admin/analytics:
 *   get:
 *     summary: Get admin dashboard analytics
 *     tags: [Admin]
 *     security:
 *       - bearerAuth: []
 */
router.get("/analytics", adminController.getAnalytics);

/**
 * @swagger
 * /api/admin/users:
 *   get:
 *     summary: List users, optionally filtered by role
 *     tags: [Admin]
 *     security:
 *       - bearerAuth: []
 */
router.get("/users", adminController.getUsers);

module.exports = router;
