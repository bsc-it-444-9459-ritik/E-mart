import express from "express";
import {
  createContactMessageController,
  createReportTicketController,
  getSiteContentController,
} from "../controller/site.controller.js";

const siteRoute = express.Router();

siteRoute.get("/content", getSiteContentController);
siteRoute.post("/contact", createContactMessageController);
siteRoute.post("/report", createReportTicketController);

export default siteRoute;
