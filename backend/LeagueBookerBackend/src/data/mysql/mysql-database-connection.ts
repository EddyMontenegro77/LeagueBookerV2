import mysql from "mysql2";
import dbConfig from "./config/db.config.ts";
import fs from 'fs';
import path from 'path';

const caFilePath = path.resolve(
    __dirname,
    '../mysql/config/ca.pem' 
  );

  const connection = mysql.createConnection({
    host: dbConfig.HOST,
    user: dbConfig.USER,
    password: dbConfig.PASSWORD,
    database: dbConfig.DB,
    port: dbConfig.PORT,
    ssl: {
      ca: fs.readFileSync(caFilePath, 'utf-8'),
    },
  });
  
  // Manejo de la conexión
  connection.connect((err) => {
    if (err) {
      console.log('Error al conectar con DB:', err);
      return;
    }
    console.log('Conexión exitosa a DB');
  });


export default connection;

