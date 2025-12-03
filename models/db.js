import knex from 'knex';
// Vì file này nằm trong thư mục models, nên cần dùng ../ để ra ngoài lấy knexfile.js ở root
import knexFile from '../knexfile.js'; 

const db = knex(knexFile);

export default db;