const express=require('express'); const app=express(); app.use(express.json());
let products=[{id:1,name:'Laptop',category:'Electronics',price:65000,quantity:5},{id:2,name:'Notebook',category:'Stationery',price:80,quantity:100}]; let nextId=3;
app.get('/products',(req,res)=>res.json(products));
app.get('/products/category/:category',(req,res)=>{const found=products.filter(p=>p.category.toLowerCase()===req.params.category.toLowerCase()); return found.length?res.json(found):res.status(404).json({error:'Category not found'});});
app.get('/products/:id',(req,res)=>{const p=products.find(x=>x.id===Number(req.params.id)); return p?res.json(p):res.status(404).json({error:'Product ID not found'});});
app.post('/products',(req,res)=>{const {name,category,price,quantity}=req.body;if(!name||!category||!Number.isFinite(price)||!Number.isInteger(quantity))return res.status(400).json({error:'name, category, numeric price and integer quantity are required'});const p={id:nextId++,name,category,price,quantity};products.push(p);res.status(201).json(p);});
app.put('/products/:id',(req,res)=>{const p=products.find(x=>x.id===Number(req.params.id));if(!p)return res.status(404).json({error:'Product ID not found'});Object.assign(p,req.body,{id:p.id});res.json(p);});
app.delete('/products/:id',(req,res)=>{const i=products.findIndex(x=>x.id===Number(req.params.id));if(i<0)return res.status(404).json({error:'Product ID not found'});res.json(products.splice(i,1)[0]);});
app.listen(3003,()=>console.log('Product API: http://localhost:3003/products'));
