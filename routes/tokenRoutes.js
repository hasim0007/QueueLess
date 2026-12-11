
const express = require("express");
const router = express.Router();

const tokenController = require("../controllers/tokenController");

// CREATE
router.post("/", tokenController.createToken);

// READ ALL
router.get("/", tokenController.getAllTokens);

// READ ONE
router.get("/:id", tokenController.getTokenById);

// UPDATE
router.put("/:id", tokenController.updateToken);

// DELETE
router.delete("/:id", tokenController.deleteToken);

module.exports = router;
