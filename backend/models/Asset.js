const mongoose = require('mongoose');

const AssetSchema = new mongoose.Schema({
    name: { type: String, required: true }, // Ej: "Discover 125st" o "R36 Max"
    category: { type: String, required: true }, // Ej: "Vehículo" o "Consola"
    serialNumber: String,
    lastMaintenance: { type: Date, default: Date.now },
    status: { type: String, enum: ['Excelente', 'Requiere Revisión', 'En Reparación'], default: 'Excelente' },
    description: String
});

module.exports = mongoose.model('Asset', AssetSchema);