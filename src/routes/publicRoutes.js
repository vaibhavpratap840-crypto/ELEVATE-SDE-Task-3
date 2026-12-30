const express = require("express");
const {
  createApplication,
  trackApplication,
  verifyCertificate,
} = require("../controllers/publicController");

const router = express.Router();

// Citizen / Public Endpoints
router.post("/applications", createApplication);
router.get("/applications/track/:applicationId", trackApplication);
router.get("/certificates/verify/:certificateId", verifyCertificate);

module.exports = router;
