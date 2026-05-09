const mongoose = require('mongoose')

const VehicleSchema = new mongoose.Schema({
  name: String,
  type: String,
  price: String,
  description: String
}, { timestamps: true })

module.exports = mongoose.model('Vehicle', VehicleSchema)
