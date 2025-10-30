const express = require("express");
const Book = require("../models/book.model");
const router = express.Router();

router.get("/", async (req, res) => {
  const page = Number(req.query.page) || 1;
  const limit = Number(req.query.limit) || 10;
  const skip = (page - 1) * limit;

  const total = await Book.countDocuments();
  const books = await Book.find().skip(skip).limit(limit);

  res.json({ page, limit, total, books });
});

router.post("/", async (req, res) => {
  const { title, author, year } = req.body;
  const newBook = await Book.create({ title, author, year });
  res.json(newBook);
});

router.put("/:id", async (req, res) => {
  const updatedBook = await Book.findByIdAndUpdate(
    req.params.id,
    req.body,
    { new: true }
  );
  res.json(updatedBook);
});

router.delete("/:id", async (req, res) => {
  await Book.findByIdAndDelete(req.params.id);
  res.json({ message: "Book deleted" });
});

module.exports = router;