const express = require('express');
const mongoose = require('mongoose');
const Asset = require('./models/Asset');
const cors = require('cors');

const app = express();
app.use(cors()); 

app.use(express.json());
// La URL usa 'db' porque así nombramos al servicio en docker-compose
const MONGO_URI = process.env.MONGO_URL || 'mongodb://admin:password123@db:27017/tech_db?authSource=admin';

mongoose.connect(MONGO_URI)
  .then(() => console.log('✅ Conexión exitosa a MongoDB en Docker'))
  .catch(err => console.error('❌ Error al conectar a MongoDB:', err));

app.get('/', (req, res) => {
  res.json({ 
    message: "API de Gestión de Activos funcionando",
    status: "Online" 
  });
});

const assetSchema = new mongoose.Schema({
    name: String,
    category: String,
    status: String,
    date: { type: Date, default: Date.now }
});

const PORT = 3000;
app.listen(PORT, () => {
  console.log(`🚀 Servidor corriendo en http://localhost:${PORT}`);
});
// Ruta para crear un nuevo activo
app.post('/assets', async (req, res) => {
    try {
        const newAsset = new Asset(req.body);
        const savedAsset = await newAsset.save();
        res.status(201).json(savedAsset);
    } catch (err) {
        res.status(400).json({ error: err.message });
    }
});

// Ruta para ver todos los activos
app.get('/assets', async (req, res) => {
    const assets = await Asset.find();
    res.json(assets);
});
// Ruta para eliminar un activo por ID
app.delete('/assets/:id', async (req, res) => {
    try {
        const deletedAsset = await Asset.findByIdAndDelete(req.params.id);
        if (!deletedAsset) return res.status(404).json({ message: "No encontrado" });
        res.json({ message: "Activo eliminado correctamente" });
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});
app.patch('/assets/:id', async (req, res) => {
    try {
        const updatedAsset = await Asset.findByIdAndUpdate(
            req.params.id, 
            { status: req.body.status }, 
            { new: true }
        );
        res.json(updatedAsset);
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});