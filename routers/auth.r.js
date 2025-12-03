import express from "express"; // [cite: 410]
import {
  getLogin,
  getRegister,
  postLogin,
  getLogout,
  postRegister,
} from "../controllers/auth.c.js"; // [cite: 411]

const router = express.Router(); // [cite: 413]

router.get("/login", getLogin);
router.get("/register", getRegister);
router.get("/logout", getLogout);
router.post("/login", postLogin);
router.post("/register", postRegister);

export default router; // [cite: 414]