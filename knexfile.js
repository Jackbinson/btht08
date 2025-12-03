import "dotenv/config";

// Kiểm tra xem máy có đọc được file .env không
const dbUrl = process.env.DATABASE_URL;

console.log("---------------------------------------------------");
console.log("KIỂM TRA KẾT NỐI DATABASE:");
if (dbUrl) {
    console.log("✅ Trạng thái: Đã tìm thấy DATABASE_URL trong file .env");
    console.log("🔗 URL (ẩn mật khẩu):", dbUrl.split(":")[0] + "://...@" + dbUrl.split("@")[1]); 
} else {
    console.log("❌ Trạng thái: KHÔNG tìm thấy DATABASE_URL!");
    console.log("⚠️  Lỗi: Server đang cố kết nối vào Localhost thay vì Supabase.");
    console.log("👉 Cách sửa: Kiểm tra lại tên file .env hoặc nội dung bên trong.");
}
console.log("---------------------------------------------------");

export default {
  client: "pg", 
  connection: {
    connectionString: dbUrl,
    ssl: { rejectUnauthorized: false }, // Bắt buộc có dòng này cho Supabase
  },
  migrations: {
    directory: "./db/migrations",
  },
  seeds: {
    directory: "./db/seeds",
  },
  pool: {
    min: 2,
    max: 10,
  },
};