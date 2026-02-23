const express = require('express')
const mongoose = require('mongoose')
const dotenv = require("dotenv").config()
const Makeup = require('./models/Makeup')
const app = express()

app.use(express.static('public'))
app.set('view engine', 'ejs')
app.use(express.urlencoded({ extended: false }));



async function connectToDB(){ //connection to the database
    try{
        await mongoose.connect(process.env.MONGODB_URI)
        console.log("Connected to Database")
    }
    catch(error){
        console.log("Error Occured",error)
    }
}
connectToDB()
// ROUTES 

// home page
app.get('/', (req, res) => {
  res.render('homepage')
})

// INDEX
app.get('/makeup', async (req, res) => {
  const allMakeup = await Makeup.find()
  res.render('all-makeup', { allMakeup: allMakeup })
})

// NEW
app.get('/makeup/new', (req, res) => {
  res.render('new-makeup')
})

// CREATE:
app.post('/makeup', async (req, res) => {

  if (req.body.inStock === 'on') {
    req.body.inStock = true
  } else {
    req.body.inStock = false
  }
  await Makeup.create(req.body)
  res.redirect('/makeup')
})

// SHOW
app.get('/makeup/:id', async (req, res) => {
  const item = await Makeup.findById(req.params.id)
  res.render('makeup-details', { item: item })

})

// EDIT
app.get('/makeup/:id/edit', async (req, res) => {
  const item = await Makeup.findById(req.params.id)
  res.render('update-makeup', { item: item })

})

// UPDATE
app.post('/makeup/:id/update', async (req, res) => {

  if (req.body.inStock === 'on') {
    req.body.inStock = true
  } else {
    req.body.inStock = false
  }
  await Makeup.findByIdAndUpdate(req.params.id, req.body)
  res.redirect('/makeup/' + req.params.id)

})

// DELETE
app.post('/makeup/:id/delete', async (req, res) => {
  await Makeup.findByIdAndDelete(req.params.id)
  res.redirect('/makeup')
})

app.listen(3000, () => {
  console.log('Server running')
})