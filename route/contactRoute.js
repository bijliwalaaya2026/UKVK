const express = require("express");
const router = express.Router();

const {
  createContact,
  getAllContacts,
  getSingleContact,
  updateContact,
  deleteContact
} = require("../controllers/contactControllers");

// CREATE
router.post("/contact", createContact);

// READ ALL
router.get("/contacts", getAllContacts);

// READ SINGLE
router.get("/contact/:id", getSingleContact);

// UPDATE
router.put("/contact/:id", updateContact);

// DELETE
router.delete("/contact/:id", deleteContact);

module.exports = router;