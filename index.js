import express from "express";
import { connectDB } from "./src/config/db.js";
import loginwithEmail from "./src/routes/emailPassword.route.js";
import googleAuthLogin from "./src/routes/googleAuth.route.js";

const PORT = process.env.PORT || 3000;
const app = express();
// connecte to db
connectDB();
// email and password
app.use("/crediential", loginwithEmail);
app.use("/google", googleAuthLogin);

app.listen(PORT, () => {
  console.log(`server is running http://localhost:${PORT}`);
});
