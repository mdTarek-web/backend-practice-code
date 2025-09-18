const express = require("express");
const mongoose = require("mongoose");

const app = express();
const port = 3002;

//create product Schema
const productsSchema = new mongoose.Schema({
    title: {
        type: String,
        required: [true, "product title is required"],
        minlength:[3, "minimum length of the product title should be 3"],
        maxlength: [10, "maximun length of the product title should be 10"],
        uppercase: true,
        trim: true,
        // enum: {
        //     values: ["iphone18", "samsung"],
        //     message: '{VALUE} is not supported'
        // }

        // validate: {
        //     validator: function (v) {
        //         return v.length == 10;
        //     },
        //     message: (props) =>
        //         `${props.value} is not a valid title`,
        // },
    },
    price : {
        type: Number,
        min: [200, "minimum price of the product should be 200"],
        max: [2000, "maximum price of the product should be 2000"],
        required: true,
    },
    rating : {
        type: Number,
        required: true,
    },
    // email : {
    //     type: String,
    //     unique: true,
    // },
    description: {
        type: String,
        required: true,
    },
     phone: {
        type: String,
        required: [true, "phone number is required"], 
        validate: {
            validator: function(v){
                const phoneRegex = /\d{3}-\d{3}-\d{4}/
                return phoneRegex.test(v);
            },
            message: (props) => `${props.value} is not a valid phone number`,
        },
    },
    createAt: {
        type: Date,
        default: Date.now
    }
});
//create product model
const Product = mongoose.model("Products", productsSchema);

const connectDB = async () =>{
    try {
       await mongoose.connect("mongodb://127.0.0.1:27017/testProductDB");
        console.log("db is connected")
    } catch (error) {
        console.log("db is not connectde");
        console.log(error.message);
        process.exit(1);
    }
}

app.use(express.json())
app.use(express.urlencoded({extended: true}));

app.listen(port,async ()=>{
    console.log(`server is running at http://localhost:${port}`);
    await connectDB();
});

app.get("/", (req, res) => {
    res.send("welcome to home page");
});
//create
app.post("/products", async (req, res) => {
    try {
        //get data from request body
        const title = req.body.title;
        const price = req.body.price;
        const rating = req.body.rating;
        const description = req.body.description;
        const phone = req.body.phone;

        const newProduct = new Product({
            title: title,
            price: price,
            rating: rating,
            description: description,
            phone: phone
        });
        const productData = await newProduct.save();
        // const productData = await Product.insertMany([
        //     {
        //         title: "iphone 4",
        //         price: 70,
        //         description: "beautiful phone",
        //     },
        //     {
        //         title: "iphone 5",
        //         price: 80,
        //         description: "beautiful phone",
        //     },
        //     {
        //         title: "iphone 6",
        //         price: 100,
        //         description: "beautiful phone",
        //     }
        // ]);

        res.status(201).send( productData );
    } catch (error) {
        res.status(500).send({ message : error.message});
    }
});
app.get("/products", async (req, res) =>{
    try {
        const price = req.query.price;
        const rating = req.query.rating;
        let products;
        if(price && rating){
        //    products = await Product.find({price: { $gt: price}});
              products = await Product.find({
                $or: [{ price: {$gt: price }}, { rating: { $gt: rating }}],
              })
            //   .sort({ price: -1 })
            //   .select({ title: 1, _id: 0});
            //   .countDocuments();
        }else{
           products = await Product.find()
        //    .sort({ price: -1 })
        //    .select({ title: 1, _id: 0});
        }
        if(products){
            res.status(200).send({
                success: true,
                message: "return all product",
                data : products
            });
        }else{
             res.status(404).send({
                success : false,
                message: "products not found",
            });
        }
    } catch (error) {
        res.status(500).send({ message : error.message});
    }
})

app.get("/products/:id", async (req, res) =>{
    try {
        const id = req.params.id;
        const product = await Product.findOne({_id: id});
        // const products = await Product.findOne({ _id: id}).select({
        //     title: 1,
        //     price: 1,
        //     _id: 0,
        // });
        if(product){
            res.status(200).send({
                success: true,
                message: "return single product",
                data : product
            });
        }else{
            res.status(404).send({
                success : false,
                message: "product was not found with this id",
            });
        }
    } catch (error) {
        res.status(500).send({ message : error.message});
    }
});

app.delete("/products/:id", async (req, res)=>{
    try {
        const id = req.params.id;
        const product = await Product.findByIdAndDelete({ _id: id});
        if(product){
            res.status(200).send({
                success: true,
                message: "deleted single product",
                data : product
            });
        }else{
            res.status(404).send({
                success : false,
                message: "product was not deleted with this id",
            });
        }
    } catch (error) {
        res.status(500).send({ message : error.message});
    }
});

app.put("/products/:id", async (req, res) => {
    try{
        const id = req.params.id;
        const updatedProduct = await Product.updateOne(
            { _id: id},
            {
                $set: {
                   title: req.body.title,
                   price: req.body.price,
                   description: req.body.description,
                   rating: req.body.rating,
                   phone: req.body.phone,
                },
            },
            { new: true }
        );
         if(updatedProduct){
            res.status(200).send({
                success: true,
                message: "updated single product",
                data : updatedProduct
            });
        }else{
            res.status(404).send({
                success : false,
                message: "product was not update with this id",
            });
        }
    }catch(error){
        res.status(500).send({ message : error.message});
    }
})