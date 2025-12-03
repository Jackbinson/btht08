import bcrypt from 'bcryptjs';

const users = [
    {
        username: "un01",
        name: 'Nguyễn Văn A',
        email: 'nguyenvana@example.com',
        password: bcrypt.hashSync('123', 10)
    },
    {
        username: 'un02',
        name: 'Trần Thị B',
        email: 'tranthib@example.com',
        password: bcrypt.hashSync('123', 10)
    }
];

export async function seed(knex) {
    // Xóa dữ liệu cũ để tránh trùng lặp
    await knex('users').del();
    
    // Thêm dữ liệu mới
    await knex('users').insert(users);
}