import cors from "cors";
import express from "express";
import { listing } from "./data/listing.js";

const app = express();

app.use(cors());
app.use(express.json());
app.get("/api/listing", (_request, response) => response.json(listing));
app.get("/api/health", (_request, response) => response.json({ status: "ok" }));

export default app;
