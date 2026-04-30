const express = require("express");
const {
  createContact,
  getAllContacts,
  updateContact,
  getSingleContact,
  deleteContact,
} = require("../controller/cntController");

const router = express.Router();

// Routes
router.post("/contact", createContact);
router.get("/contact", getAllContacts);
router.get("/contact/:id", getSingleContact);
router.put("/contact/:id", updateContact);
router.delete("/contact/:id", deleteContact);
console.log("routes are sucessfully routed--------------------->3");

module.exports = router;
