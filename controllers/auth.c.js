import userM from "../models/user.m.js"; // [cite: 334]
import bcrypt from "bcryptjs"; // [cite: 335]

// GET Login Page [cite: 336-338]
export const getLogin = (req, res) => {
  res.render("auth/login", { layout: "auth" });
};

// GET Register Page [cite: 339-341]
export const getRegister = (req, res) => {
  res.render("auth/register", { layout: "auth" });
};

// POST Login [cite: 352-376]
export const postLogin = async (req, res) => {
  const { username, password } = req.body;
  try {
    const user = await userM.oneByUsername(username);
    if (!user) {
      return res.render("auth/login", {
        layout: "auth",
        error: "Invalid username or password",
      });
    }

    const isPasswordValid = bcrypt.compareSync(password, user.password);
    if (!isPasswordValid) {
      return res.render("auth/login", {
        layout: "auth",
        error: "Invalid username or password",
      });
    }

    // Lưu thông tin vào session
    req.session.userId = user.id;
    // Lưu object user vào session để tiện hiển thị
    req.session.user = {
      username: user.username,
      name: user.name,
      email: user.email,
      initials: user.name
        .split(" ")
        .map((n) => n.charAt(0).toUpperCase())
        .join(""),
    };

    res.render("auth/loginSuccess", {
      layout: "auth",
      user: req.session.user,
    });
  } catch (error) {
    console.error(error);
    res.status(500).send("Internal server error");
  }
};

// POST Register [cite: 379-406]
export const postRegister = async (req, res) => {
  const { username, name, email, password } = req.body;
  try {
    const existingUser = await userM.oneByUsername(username);
    if (existingUser) {
      return res.render("auth/register", {
        layout: "auth",
        error: "Username already taken",
        form: { username, name, email },
      });
    }

    const hashedPassword = bcrypt.hashSync(password, 10);
    const newUser = {
      username,
      name,
      email,
      password: hashedPassword,
    };

    await userM.add(newUser);

    // Auto login hoặc thông báo thành công
    res.render("auth/loginSuccess", {
      layout: "auth",
      user: {
        name: name,
        email: email,
        initials: name
          .split(" ")
          .map((n) => n.charAt(0).toUpperCase())
          .join(""),
      },
    });
  } catch (error) {
    console.error(error);
    res.status(500).send("Internal Server Error");
  }
};

// GET Logout [cite: 343-350]
export const getLogout = (req, res) => {
  req.session.destroy((err) => {
    if (err) {
      return res.status(500).send("Failed to logout");
    }
    res.redirect("/auth/login");
  });
};