require('dotenv').config();
const express = require('express');
const cors = require('cors');
const { Sequelize, DataTypes } = require('sequelize');

const app = express();
app.use(cors());
app.use(express.json());

// Conexión con Sequelize
// Cambia la parte de la conexión por esta prueba rápida:
const sequelize = new Sequelize('apx_store', 'root', '', {
  host: 'localhost',
  dialect: 'mysql'
});

// Definir el Modelo (Debe coincidir con tu tabla en phpMyAdmin)
const Producto = sequelize.define('Producto', {
  title: DataTypes.STRING,
  price_sale: DataTypes.DECIMAL(10, 2),
  image_url: DataTypes.TEXT,
  category: DataTypes.STRING,
  stock_actual: DataTypes.INTEGER
}, { tableName: 'productos', timestamps: false });

// Ruta para obtener los productos
app.get('/api/productos', async (req, res) => {
  try {
    const productos = await Producto.findAll();
    res.json(productos);
  } catch (error) {
    res.status(500).json({ error: 'Error al obtener productos' });
  }
});

const PORT = process.env.PORT || 3001;
app.listen(PORT, async () => {
  try {
    await sequelize.authenticate();
    console.log(`🚀 Conexión neón establecida con MySQL`);
    console.log(`🔥 Backend APX en puerto ${PORT}`);
  } catch (error) {
    console.error('❌ Error de conexión:', error);
  }
});