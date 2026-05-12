const { Sequelize } = require('sequelize');
require('dotenv').config();

// Configuración basada en tu entorno local (image_81373e.png)
const sequelize = new Sequelize('apx_store', 'root', '', {
  host: 'localhost',
  dialect: 'mysql',
  logging: false,
});

const conectarDB = async () => {
  try {
    await sequelize.authenticate();
    console.log('🚀 Conexión neón establecida con MySQL');
  } catch (error) {
    console.error('❌ Error de conexión:', error);
  }
};

module.exports = { sequelize, conectarDB };