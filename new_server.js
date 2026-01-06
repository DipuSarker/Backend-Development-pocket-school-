const express = require('express')
const axios = require('axios')
const { error } = require('node:console')
const app = express()

const PORT = 6666



app.get('/home',(req, res) => {
    res.send('Hello world')
})

app.get('/user',(req, res) => {
    // // res.send('Hello world')
    // res.json(data)
    const url = "http://localhost:5555/student"
    
    axios.get(url)
    .then(response => {
        console.log("Response data :", response.data);
    })
    .catch(error => {
        console.error("Response Error:", error.message);
        
    })

})


app.listen(PORT, () => {
    console.log(`Server is running ${PORT}`);
    
})