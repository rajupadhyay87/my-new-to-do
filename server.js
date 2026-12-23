import express from 'express';
import path from 'path'
import {MongoClient} from 'mongodb'
const app = express();
const publicPath = path.resolve('public')
app.use(express.static(publicPath))
app.set("view engine","ejs")

const dbName = "to-do-app";
const collectionNamee = "to-do";
const url ="mongodb://localhost";
const client = new MongoClient(url);

const connection = async()=>{
    const connect = await client.connect();
    return await connect.db(dbName)
}

app.use(express.urlencoded({extended:false}))




app.get("/",async(req,res)=>{
    const db = await connection();
    const collection = db.collection(collectionNamee);
    const result = await collection.find().toArray();
    console.log(result);
    res.render("list",{result});
})
app.get("/add",(req,res)=>{
    res.render("add");
})
app.get("/update",(req,res)=>{
    res.render("update")
})

app.post("/update",(req,res)=>{
    res.redirect("/")
})
app.post("/add",async(req,res)=>{
    const db = await connection();
    const collection = db.collection(collectionNamee);
    const result = collection.insertOne(req.body);
    if(result){
        res.redirect("/");
    }
    else{
         res.redirect("/add")
    }
    
})

app.listen(5555);