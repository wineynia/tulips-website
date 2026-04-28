import express from "express";
import { tulipRegions } from "../data/tulips.js";

const router = express.Router();

router.get("/", (req, res) => {
  res.render("pages/regions", {
    title: "Tulip Regions",
    subtitle: "Where tulips thrive around the world",
    tulipRegions,
  });
});

router.get("/:slug", (req, res) => {
  const region = tulipRegions.find((r) => r.slug === req.params.slug);

  res.render("pages/region-details", {
    title: region ? region.name : "Region not found",
    subtitle: region ? region.fact : "",
    region,
  });
});

export default router;
