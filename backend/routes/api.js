import express from "express";
import { nanoid } from "nanoid";
import Url from "../models/Url.js";
import authMiddleware from "../middleware/authMiddleware.js"; // <-- Import middleware

const router = express.Router();
const BASE_URL = process.env.BASE_URL || "http://localhost:5000";

// @route   POST /api/shorten
// @desc    Create shortened URL (now protected)
// @access  Private
router.post("/shorten", authMiddleware, async (req, res) => {
  try {
    const { original_url } = req.body;
    const userId = req.user.id;

    // Basic URL validation
    if (!original_url) {
      return res.status(400).json({ error: "Original URL is required" });
    }

    // Add protocol if not present
    let validUrl = original_url;
    if (
      !original_url.startsWith("http://") &&
      !original_url.startsWith("https://")
    ) {
      validUrl = "https://" + original_url;
    }

    let existingUrl = await Url.findOne({
      original_url: validUrl,
      user: userId,
    });

    if (existingUrl) {
      return res.json({
        original_url: existingUrl.original_url,
        short_code: existingUrl.short_code,
        short_url: `${BASE_URL}/${existingUrl.short_code}`,
        created_at: existingUrl.created_at,
      });
    }

    // Generate unique short code
    let short_code;
    let isUnique = false;
    while (!isUnique) {
      short_code = nanoid(6);
      const existing = await Url.findOne({ short_code });
      if (!existing) {
        isUnique = true;
      }
    }

    // Create new URL entry
    const newUrl = new Url({
      original_url: validUrl,
      short_code,
      user: userId,
    });

    await newUrl.save();

    res.status(201).json({
      original_url: newUrl.original_url,
      short_code: newUrl.short_code,
      short_url: `${BASE_URL}/${newUrl.short_code}`,
      created_at: newUrl.created_at,
    });
  } catch (error) {
    console.error("Error creating short URL:", error);
    res.status(500).json({ error: "Server error" });
  }
});

// @route   GET /api/urls
// @desc    Get all URLs for the logged-in user
// @access  Private
router.get("/urls", authMiddleware, async (req, res) => {
  try {
    // Find URLs *only* for the currently logged-in user
    const urls = await Url.find({ user: req.user.id }).sort({
      created_at: -1,
    });
    res.json(urls);
  } catch (error) {
    console.error("Error fetching URLs:", error);
    res.status(500).json({ error: "Server error" });
  }
});

export default router;