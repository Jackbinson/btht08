import db from "./db.js"; // [cite: 311]

const TABLE_NAME = "users"; // [cite: 312]

export default {
  // Lấy user theo username [cite: 323-326]
  oneByUsername: async (username) => {
    const user = await db(TABLE_NAME).select("*").where({ username }).first();
    return user;
  },
  // Thêm user mới [cite: 327-330]
  add: async (newUser) => {
    const [id] = await db(TABLE_NAME).insert(newUser).returning("id"); // PostgreSQL dùng returning
    return id;
  },
};