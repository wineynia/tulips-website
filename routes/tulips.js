import express from "express";
import { tulipTypes } from "../data/tulips.js";

const router = express.Router();

router.get("/", (req, res) => {
  res.render("pages/tulips", {
    title: "Tulip Types",
    subtitle: "Explore different tulip varieties",
    tulipTypes,
  });
});

router.get("/:slug", (req, res) => {
  const tulip = tulipTypes.find((t) => t.slug === req.params.slug);

  res.render("pages/tulip-details", {
    title: tulip ? tulip.name : "Tulip not found",
    subtitle: tulip ? tulip.color : "",
    tulip,
  });
});

export default router;
