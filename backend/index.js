const express = require("express") 
const cors = require("cors") 
const mysql = require("mysql2") 

const app = express() 
app.use(cors()) 
app.use(express.json()) 


const db = mysql.createConnection({ 
host: "localhost", 
user: "root", 
password: "manD7oka", 
database: "productos_db" 
}) 

db.connect(err => { 
if (err) console.log(err) 
else console.log("bd conectada") 
}) 




app.get("/productos", (req, res) => { 
db.query("SELECT * FROM productos", (err, result) => { 
if (err) return res.json(err) 
res.json(result) 
}) 
}) 


app.post("/productos", (req, res) => { 
const {nombre, descripcion, precio, estado, categoria, foto} = req.body

const sql = "INSERT INTO productos (nombre, descripcion, precio, estado, categoria, foto) VALUES (?, ?, ?, ?, ?, ?)"
db.query(sql, [nombre, descripcion, precio, estado, categoria, foto], (err, result) => {
if (err) return res.json(err) 
res.json("producto creado") 
}) 
}) 




app.delete("/items/:id", (req, res) => { 
const id = req.params.id 
db.query("DELETE FROM productos WHERE id = ? ", [id], (err, result) => { 
if (err) return res.json(err) 
res.json("producto eliminado") 
}) 
}) 


app.listen(3000, () => console.log("server en puerto 3000")) 