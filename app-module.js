const express = require('express')
const app = express()
const port = 3001

// application label settings
app.set('View Engine', 'ejs')

//routing
app.get('/', (req,res) => {
  res.send('home page')
})

app.post('/api/data', (req,res) => {
  res.json({
    message: 'Data received',
    data: req.body
  })
})

app.use((err,req,res,next) => {
  console.log(err.stack)
  res.status(500).send('Something went wrong')
})

app.listen(port, () => {
  console.log(`Server is running in port ${port}`)
})