///// routes/userRoutes.js
const express = require("express");
const router = express.Router();
const courController = require("../controllers/courController");
const protect = require("../middleware/authMiddleware");
const authorize = require("../middleware/roleMiddleware");
const upload = require("../middleware/upload");

router.post("/ajouter/Cour", upload.single("image"), courController.ajouterCour);
router.get("/courslist", courController.listerCour);
module.exports = router;