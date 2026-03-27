const Contact = require("../model/contactModel");

// ✅ CREATE
exports.createContact = async (req, res) => {
  try {
    const { name, email, phone, reason } = req.body;

    if (!name || !email || !phone || !reason) {
      return res.status(400).json({ message: "All fields are required" });
    }

    const newContact = new Contact({
      name,
      email,
      phone,
      reason
    });

    await newContact.save();

    res.status(201).json({
      success: true,
      message: "Contact created successfully",
      data: newContact
    });

  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

// ✅ READ ALL
exports.getAllContacts = async (req, res) => {
  try {
    const contacts = await Contact.find().sort({ createdAt: -1 });

    res.status(200).json({
      success: true,
      count: contacts.length,
      data: contacts
    });

  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

// ✅ READ SINGLE
exports.getSingleContact = async (req, res) => {
  try {
    const contact = await Contact.findById(req.params.id);

    if (!contact) {
      return res.status(404).json({ message: "Contact not found" });
    }

    res.status(200).json({
      success: true,
      data: contact
    });

  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

// ✅ UPDATE
exports.updateContact = async (req, res) => {
  try {
    const updated = await Contact.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true }
    );

    if (!updated) {
      return res.status(404).json({ message: "Contact not found" });
    }

    res.status(200).json({
      success: true,
      message: "Contact updated",
      data: updated
    });

  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

// ✅ DELETE
exports.deleteContact = async (req, res) => {
  try {
    const deleted = await Contact.findByIdAndDelete(req.params.id);

    if (!deleted) {
      return res.status(404).json({ message: "Contact not found" });
    }

    res.status(200).json({
      success: true,
      message: "Contact deleted"
    });

  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};