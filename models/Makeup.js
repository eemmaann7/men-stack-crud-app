const mongoose = require('mongoose')

const makeupSchema = new mongoose.Schema({
  name: {
    type: String,
    required: true
},
  brand: {
    type: String,
    required: true
},
  type: {
    type: String,
    required: true
},
  price: {
    type: Number,
    required: true, min: 0
},
  inStock: { 
    type: Boolean,
    default: false
},
})

module.exports = mongoose.model('Makeup', makeupSchema)