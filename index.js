const express = require('express')
const app = express()
const PORT = process.env.PORT || 3000
const path = require('path')

const htmlPath = path.join(__dirname, 'index.html')

app.get('/', (req, res) => {
    // console.log(req)
    // res.send('<h1>GET request to homepage</h1><p>hello</p>')
    res.sendFile(htmlPath, (err) => {
        res.send('An error has occurred')
    })
})

app.get('/about', (req, res) => {
    res.send('<h1>This is the about page</h1>')
})

app.listen(PORT, () => {
    console.log(`listening on port ${PORT}`)
})