const mysql = require('mysql2/promise');

async function main() {
  const connection = await mysql.createConnection({
    host: 'localhost',
    user: 'root',
    password: 'tu_password',
    database: 'citas_medicas'
  });
  console.log('¡Conectado!');

  const [rows] = await connection.execute('SELECT * FROM especialidades');
  console.log(rows);

  await connection.end();
}
main().catch(console.error);
