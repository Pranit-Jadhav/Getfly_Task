import { DataTypes } from "sequelize";
import db from "../config/db.js";


import Project from "./Project.js";
import User from "./User.js";

const DailyReport = db.define(
  "DailyReport",
  {
    id: {
      type: DataTypes.INTEGER,
      primaryKey: true,
      autoIncrement: true,
    },

    project_id: {
      type: DataTypes.INTEGER,
      allowNull: false,
      references: {
        model: Project,
        key: "id",
      },
      onDelete: "CASCADE",
    },

    user_id: {
      type: DataTypes.INTEGER,
      allowNull: false,
      references: {
        model: User,
        key: "id",
      },
      
    },

    date: {
      type: DataTypes.DATEONLY,  
      allowNull: false,
    },

    work_description: {
      type: DataTypes.TEXT,
      allowNull: false,
    },

    weather: {
      type: DataTypes.STRING,
      allowNull: true,
    },

    worker_count: {
      type: DataTypes.INTEGER,
      allowNull: true,
    },
  },
  {
    tableName: "daily_reports",
    timestamps: true,
  }
);

Project.hasMany(DailyReport, { foreignKey: "project_id" });
DailyReport.belongsTo(Project, { foreignKey: "project_id" });

User.hasMany(DailyReport, { foreignKey: "user_id" });
DailyReport.belongsTo(User, { foreignKey: "user_id" });

export default DailyReport;
