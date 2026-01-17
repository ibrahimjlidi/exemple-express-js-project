///// routes/userRoutes.js
const express = require("express");
const router = express.Router();
const userController = require("../controllers/userController");
const protect = require("../middleware/authMiddleware");
const authorize = require("../middleware/roleMiddleware");
const upload = require("../middleware/upload");


router.post("/ajouter", upload.single("image"), userController.ajouterUtilisateur);
router.get("/showusers", protect, authorize(["baybsitter","admin"]) ,userController.listerUtilisateurs);
module.exports = router;