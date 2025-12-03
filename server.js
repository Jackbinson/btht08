import express from "express";
import { engine } from "express-handlebars";
import session from "express-session";
import "dotenv/config";

import authRouter from "./routers/auth.r.js";
// 1. THÊM DÒNG NÀY ĐỂ IMPORT HOME ROUTER
import homeRouter from "./routers/home.r.js"; 

const app = express();
const port = process.env.PORT || 3000;

app.engine("hbs", engine({
    extname: "hbs",
    defaultLayout: "main",
    layoutsDir: "views/layouts",
    partialsDir: "views/partials"
}));
app.set("view engine", "hbs");
app.set("views", "./views");

app.use(express.urlencoded({ extended: true }));
app.use(express.static("public"));

app.use(session({
    secret: process.env.SESSION_SECRET,
    resave: false,
    saveUninitialized: true,
    cookie: { secure: false }
}));

app.use((req, res, next) => {
    res.locals.user = req.session.user || null;
    next();
});

// Routes
app.use("/auth", authRouter);

// 2. THÊM DÒNG NÀY ĐỂ SERVER NHẬN DIỆN TRANG CHỦ "/"
app.use("/", homeRouter); 

app.listen(port, () => {
    console.log(`Server running at http://localhost:${port}`);
});