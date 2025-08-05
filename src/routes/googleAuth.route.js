import express from "express";
import {
  callbackUrl,
  genrateGoogleOathUrl,
} from "../controllers/googleAuth.controller.js";
const route = express.Router();

route.get("/", genrateGoogleOathUrl);
route.get("/callback", callbackUrl);

export default route;
