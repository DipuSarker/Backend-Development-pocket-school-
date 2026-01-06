const express = require('express')
const app = express()
const PORT = 5555

const data = {
    name: "Dipu",
    age : 35
}

app.get('/home',(req, res) => {
    res.send('Hello world')
})

app.get('/user',(req, res) => {
    // res.send('Hello world')
    res.json(data)
})

app.get('/student',(req, res) => {
    // res.send('Hello world')
    console.log(req.query.id)
    console.log(req.params.id);
    
    
    res.send({
        name: "Munna",
        age: 25
    })
})

app.listen(PORT, () => {
    console.log(`Server is running ${PORT}`);
    
})