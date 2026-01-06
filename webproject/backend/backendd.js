import express from "express";
import mysql from "mysql2";
import cors from "cors";
import multer from "multer";
import path from "path";
import fs from "fs";



const app = express();
app.use(cors());
app.use(express.json());

app.use(express.static('public'));

const storage = multer.diskStorage({
  destination: (req, res ,cb) => {
    cb(null, 'images/')
  },
    filename:(req, file, cb)=>{
    cb(null,file.originalname + "_" + Date.now() + path.extname(file.originalname))
  }
})

const upload = multer(
  {
    storage:storage
  }
)

const db = mysql.createConnection({
  host:  "localhost",
  user:  "root",
  password:  "",
  database:  "webproject_db",
});

app.get('/users/majors',(req ,res)=>
{
 const q = "select * from major" ;
 db.query(q, (err,data) =>{
  if (err)
  {
    console.log(err);
    return res.json(err);
  }
  return res.json(data);
 })
});
app.post("/modify/:username",(req, res) => {
   const username = req.params.username;
    const password = req.body.password; 
   const email= req.body.email;
  

const q = "UPDATE user SET `id`=?, `username`= ?, `email`= ?, `password`= ? WHERE username = ?";
db.query(q, [id,username,email,password], (err, data) => {
    if (err) return res.send(err);
    return res.json(data);
  });
});


 app.get('/search/:id', (req, res) => {
          const id = req.params.id;          
          const q = "SELECT * FROM user WHERE username = ?";
          db.query(q,[id] ,(err, data) => {
    if (err) {
      return res.json(err);
      }
        return res.json(data);
  });
});

app.get("/books", (req, res) => {
  const q = "SELECT books, id, title, author , description , price , Profile FROM books ORDER BY id DESC";
  db.query(q, (err, data) => {
    if (err) {
      console.log(err);
      return res.json(err);
    }
   
    return res.json(data);
  });
});



app.delete("/delete/:id", (req, res) => {
  const id = req.params.id;
 
  const q1 = "SELECT Profile from students where StdID = ?" ;
  db.query(q1,[id], (err1,data1) => {
 
   
    console.log(filePath);
     fs.unlink(filePath, (err2) => {
      if (err1 || err2) {
        console.error('Error deleting file:', err1);
        return;
      }})
  });





// Books CRUD
app.get("/api/books", async (req, res) => {
  try {
    const [rows] = await db.promise().query("SELECT id, title, author, description, price, created_at FROM books ORDER BY id DESC");
    res.json(rows);
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Could not fetch books" });
  }
});

app.get("/api/books/:id", async (req, res) => {
  try {
    const [rows] = await db.promise().query("SELECT id, title, author, description, price, created_at FROM books WHERE id = ?", [req.params.id]);
    if (!rows.length) return res.status(404).json({ message: "Book not found" });
    res.json(rows[0]);
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Could not fetch book" });
  }
});

app.post("/api/books", async (req, res) => {
  try {
    const { title, author, description, price } = req.body;
    if (!title || !author) return res.status(400).json({ message: "Missing fields" });
    const [result] = await db.promise().query("INSERT INTO books (title, author, description, price) VALUES (?, ?, ?, ?)", [title, author, description || null, price || null]);
    const [rows] = await db.promise().query("SELECT id, title, author, description, price, created_at FROM books WHERE id = ?", [result.insertId]);
    res.status(201).json(rows[0]);
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Could not create book" });
  }
});

app.put("/api/books/:id", async (req, res) => {
  try {
    const { title, author, description, price } = req.body;
    await db.promise().query("UPDATE books SET title = ?, author = ?, description = ?, price = ? WHERE id = ?", [title, author, description, price, req.params.id]);
    const [rows] = await db.promise().query("SELECT id, title, author, description, price, created_at FROM books WHERE id = ?", [req.params.id]);
    if (!rows.length) return res.status(404).json({ message: "Book not found" });
    res.json(rows[0]);
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Could not update book" });
  }
});

app.delete("/api/books/:id", async (req, res) => {
  try {
    const [result] = await db.promise().query("DELETE FROM books WHERE id = ?", [req.params.id]);
    if (result.affectedRows === 0) return res.status(404).json({ message: "Book not found" });
    res.json({ message: "Book deleted" });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Could not delete book" });
  }
});


app.get("/", (req, res) => {
  res.send("Backend is running!");
});

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});

app.listen(5000, () => {
  console.log("Connected to backend.");
});
});
