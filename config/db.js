import { Sequelize } from "sequelize";
import dotenv from "dotenv";
dotenv.config();

const db = new Sequelize(
    process.env.DB_NAME, 
    process.env.DB_USERNAME, 
    process.env.DB_PASS, {
    host: "localhost",
    dialect: "mysql",
    logging: false,
});

export const connectToDB = async () => {
  try {
    await db.authenticate();
    console.log("Connection has been established successfully.");

    await db.sync({alter: true});
    console.log("Models synced!");


  } catch (e) {
    console.error('Unable to connect to the database:', e.message);
  }
};

export default db;
