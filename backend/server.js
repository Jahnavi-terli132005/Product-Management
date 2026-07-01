const express=require("express");
const cors=require("cors");

const app=express();
app.use(cors());
app.use(express.json());
app.get("/", (req, res) => {
    res.send("Backend Running");
});
app.listen(5000,()=>{
    
    console.log("Server Started");
});
let products=[
        {
            id:1,
            name:'Iphone 14',   
            price: 120000
        },
        {
            id:2,
            name:'Iphone 13',      
            price: 100000
        },
        {
            id:3,
            name:'Iphone 12',      
            price: 80000
        }
    ];
app.get("/products",(req,res)=>{
    res.json(products);
})
app.post("/products",(req,res)=>{
    const {id,name,price}=req.body;
    if(!name||name.trim()==""){
        return res.status(400).json({
            message:"Product name is required"
        });
    }
    if(price<0){
        return res.status(400).json({
            message:"Product price cannot be negative"
        });
    }
    const newProduct={
        id,
        name,
        price
    };
    products.push(newProduct);
    res.status(201).json(newProduct);

});
app.delete("/products/:id",(req,res)=>{
    const id =Number(req.params.id);
    products=products.filter(product=>product.id!=id);
    res.json({
        message:"Product deleted successfully"
    });
});
app.put("/products/:id",(req,res)=>{
    const id=Number(req.params.id);
    const updatedProduct=req.body;
    products=products.map(product=>
        product.id==id?updatedProduct:product
    );
    res.json({
        message:"Product updated successfully"
    });
});