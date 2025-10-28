const express = require('express')

const app = express();

app.get('/', (req, res) => {
    res.send('response from server')
})

app.listen(3000)
