import express from 'express'
import router from './routes/student.js'
import { products } from './products.js'
const app = express()

// Http methos
// GET retive data
// POST create/insert data
// PUT completely update data
// PATCH partially update data
// DELETE delete data
// Any http request method


app.get('/', (req, res) => {
    res.send('<h1>welcome to expres js</h1>')
})

//regex

app.get(/x/, (req, res) => {
    res.send("if the path inclues the letter (x) it will work")
})

app.get(/^\/users\/[0-9]{4}$/, (req, res) => {
    res.send('working')
})

app.use('/students', router)

// app.get('/product', (req, res) => {
//     const {category, id} = req.query
//     res.send(`reponse ok product ${category} & product ID: ${id}`)
// })

app.get('/products', (req, res) => {
    res.json(products)
})




app.listen( 8000 ,() => {
    console.log(`server running`)
})

