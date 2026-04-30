const cntschema = require("../model/Schema");

// Create a new contact
exports.createContact = async (req, res) => {
  try {
    const { fname, lname, loc, number } = req.body;
    if (!fname || !lname || !loc || !number) {
      return res
        .status(400)
        .json({ success: false, message: "All fields are mandatory!" });
    }

    const contact = { fname, lname, loc, number };
    await cntschema.create(contact);

    return res
      .status(201)
      .json({ success: true, message: "Contact created successfully!" });
  } catch (error) {
    return res.status(500).json({ success: false, message: error.message });
  }
};

// Get all contacts
exports.getAllContacts = async (req, res) => {
  try {
    const payload = await cntschema.find({});
    return res.status(200).json({
      success: true,
      message: "All contacts fetched successfully!",
      payload,
    });
  } catch (error) {
    return res.status(500).json({ success: false, message: error.message });
  }
};

// Get a single contact by ID
exports.getSingleContact = async (req, res) => {
  try {
    const payload = await cntschema.findById(req.params.id);
    if (!payload) {
      return res
        .status(404)
        .json({ success: false, message: "No contact found" });
    }
    return res.status(200).json({
      success: true,
      message: "Single contact fetched successfully",
      payload,
    });
  } catch (error) {
    return res.status(500).json({ success: false, message: error.message });
  }
};

// Update a contact by ID
exports.updateContact = async (req, res) => {
  try {
    const contact = await cntschema.findByIdAndUpdate(
      req.params.id,
      { $set: req.body },
      { new: true },
    );

    if (!contact) {
      return res
        .status(404)
        .json({ success: false, message: "No contact found" });
    }
    return res.status(200).json({
      success: true,
      message: "Contact updated successfully",
      payload: contact,
    });
  } catch (error) {
    return res.status(500).json({ success: false, message: error.message });
  }
};

// Delete a contact by ID
exports.deleteContact = async (req, res) => {
  try {
    const deletedContact = await cntschema.findByIdAndDelete(req.params.id);
    if (!deletedContact) {
      return res
        .status(404)
        .json({ success: false, message: "No contact found" });
    }
    return res
      .status(200)
      .json({ success: true, message: "Contact deleted successfully" });
  } catch (error) {
    return res.status(500).json({ success: false, message: error.message });
  }
};
console.log("user validate sucessfully------------------------->2");
