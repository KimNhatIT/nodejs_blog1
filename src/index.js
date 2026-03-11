const path = require('path')
const express = require('express')
const morgan = require('morgan')
const methodOverride = require('method-override')
const { engine } = require('express-handlebars')
const app = express()
const port = 3000

const SortMiddleware = require('./app/middlewares/SortMiddleware')

const route = require('./routes')
const db = require('./config/db')

//Connect to DB
db.connect()

app.use(express.static(path.join(__dirname, 'public')))

app.use(
    express.urlencoded({
        extended: true,
    }),
)
app.use(express.json())

app.use(methodOverride('_method'))

//custom SortMiddleware
app.use(SortMiddleware)

// HTTP logger
// app.use(morgan("combined"));

// Template engine
app.engine(
    'hbs',
    engine({
        extname: '.hbs',
        helpers: require('./helpers/handlebars'),
    }),
)
app.set('view engine', 'hbs')
app.set('views', path.join(__dirname, 'resources', 'views'))

// console.log('PATH:',path.join(__dirname, 'resources/views'));

//Home, search, contact

//Routers init
route(app)

app.listen(port, () => console.log(`App listening at http://localhost:${port}`))
