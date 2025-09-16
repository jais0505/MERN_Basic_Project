    const express = require("express");
    const mongoose = require("mongoose");
    const app = express();
    const cors = require("cors");
    const bodyParser = require("body-parser");
    const multer = require("multer");
    const port = 5000;


    app.use(cors());
    app.use(bodyParser.json());
    app.use(bodyParser.urlencoded({ extended: true }));
    app.use(express.json());
    app.use(express.static("./public"));

    const PATH = "./public/images";
    const upload = multer({
        storage: multer.diskStorage({
            destination: PATH,
            filename: function (req, file, cb) {
                let originalname = file.originalname;
                let ext = originalname.split(".").pop();
                let filename = originalname.split(".").slice(0, -1).join(".");
                cb(null, filename + "." + ext);
            },
        }),
    });


    app.listen(port, () => {
        try {
            console.log(`Server is running ${port}`);
            mongoose.connect(
                "mongodb+srv://jaisjose:jaisjose@cluster0.860prdz.mongodb.net/db_sample"
            );
            console.log("db connection established");
        } catch (err) {
            console.error(err.message);
            process.exit(1);
        }
    });


    app.get("/test", (req, res) => {
        console.log(req.body);
        res.send({ message: "hi" });
    });

    app.get("/Message", (req, res) => {
        res.send("hlo");
    })

    app.post("/sum", (req, res) => {
        const { n1, n2 } = req.body;
        sum = n1 + n2;
        res.send({ result: sum })
    });

    app.post("/square", (req, res) => {
        const { num } = req.body;
        square = num * num;
        res.send({ result: square })
    });

    app.post("/cube", (req, res) => {
        const { num } = req.body;
        cube = num * num * num;
        res.send({ result: cube })
    })

    app.post("/largest", (req, res) => {
        const { num1, num2, num3 } = req.body;
        let large;
        if (num1 > num2) {
            if (num1 > num3) {
                large = num1;
            }
            else {
                large = num3;
            }
        } else if (num2 > num1) {
            if (num2 > num3) {
                large = num2;
            }
            else {
                large = num3;
            }
        }
        res.send({ result: large })
    });

    app.post("/prime", (req, res) => {
        const { num } = req.body;
        let flag = 0;
        for (let i = 2; i <= num / 2; i++) {
            if (num % i == 0) {
                flag = 1;
            } else {
                flag = 0;
            }
        }
        if (flag == 1) {
            res.send({ result: "Not prime number" });
        } else {
            res.send({ result: "Prime number" });
        }
    });


    app.post("/armstrong", (req, res) => {
        let { num } = req.body;
        const originalNum = num;
        let sum = 0;
        const digits = num.toString().split("");
        let power = digits.length;

        while (num > 0) {
            let digit = num % 10;
            sum += Math.pow(digit, power);
            num = Math.floor(num / 10);
        }

        if (sum == originalNum) {
            res.send({ result: "Armstrong number" });
        } else {
            res.send({ result: "Not armstrong number" });
        }
    });

    app.post("/palindrome", (req, res) => {
        let { num } = req.body;
        const temp = num;
        let rev = 0, digit;
        while (num > 0) {
            digit = num % 10;
            rev = (rev * 10) + digit;
            num = Math.floor(num / 10);
        }
        if (rev == temp) {
            res.send({ result: "Palindrome" });
        } else {
            res.send({ result: "Not palindrome" });
        }
    });

    app.post("/leap", (req, res) => {
        const { year } = req.body;
        if ((year % 4 == 0 && year % 100 != 0) || (year % 400 == 0)) {
            res.send({ result: "Leap year" });
        } else {
            res.send({ result: "Not leap year" });
        }

    });

    const districtSchemaStructure = new mongoose.Schema({
        districtName: {
            type: String,
            required: true,
        }
    });

    const District = mongoose.model("districtCollection", districtSchemaStructure);

    app.post("/District", async (req, res) => {
        try {
            const { districtName } = req.body;

            let district = await District.findOne({ districtName });

            if (district) {
                return res.json({ message: "District already exists" });
            }

            district = new District({
                districtName
            });

            await district.save();

            res.json({ message: "District inserted successfully" });
        } catch (err) {
            console.error(err.message);
            res.status(500).send("Server error");
        }
    });

    app.get("/District", async (req, res) => {
        try {
            const district = await District.find();
            if (district.length === 0) {
                return res.send({ message: "Districts not found", district: [] });
            } else {
                res.send({ district }).status(200);
            }
        } catch (err) {
            console.error("Error finiding district:", err);
            res.status(500).json({ message: "Internal server error" });
        }
    });

    app.delete("/District/:id", async (req, res) => {
        try {
            const districtId = req.params.id;
            const deletedDistrict = await District.findByIdAndDelete(districtId);

            if (!deletedDistrict) {
                return res.json({ message: "District not found" });
            } else {
                res.json({ message: "District deleted successfully", deletedDistrict });
            }
        } catch (err) {
            console.error("Error deleting district:", err);
            res.status(500).json({ message: "Internal server error" });
        }
    });

    app.put("/District/:id", async (req, res) => {
        try {
            const districtId = req.params.id;
            const { districtName } = req.body;

            let district = await District.findByIdAndUpdate(districtId, { districtName }, { new: true });

            if (!district) {
                return res.json({ message: "District not found" });
            } else {
                res.json({ message: "District updated", district });
            }
        } catch (err) {
            console.error(err.message);
            res.status(500).send("Server error");
        }

    });

    const placeSchemaStructure = new mongoose.Schema({
        placeName: {
            type: String,
            required: true
        },
        districtId: {
            type: mongoose.Schema.Types.ObjectId,
            ref: "districtCollection",
            required: true
        }
    });

    const Place = mongoose.model("placeCollection", placeSchemaStructure);

    app.post("/Place", async (req, res) => {
        try {
            const { placeName, districtId } = req.body;

            let place = await Place.findOne({ placeName });

            if (place) {
                return res.json({ message: "Place already exists" });
            }

            place = new Place({
                placeName,
                districtId
            });

            await place.save();

            res.json({ message: "Place inserted succesfully" });
        } catch (err) {
            console.error(err.message);
            res.status(500).send("Server error");
        }
    });

    app.get("/Place", async (req, res) => {
        try {
            const place = await Place.find().populate("districtId");

            if (place.length === 0) {
                return res.send({ message: "place not found", place: [] });
            } else {
                res.send({ place }).status(200);
            }
        } catch (err) {
            console.error("Error finding place:", err);
            res.status(500).json({ message: "Internal server error" });
        }
    });

    app.delete("/Place/:id", async (req, res) => {
        try {
            const placeId = req.params.id;
            const deletePlace = await Place.findByIdAndDelete(placeId);

            if (!deletePlace) {
                return res.json({ message: "Place not found" });
            } else {
                res.json({ message: "Place deleted successfully", deletePlace });
            }
        } catch (err) {
            console.error("Error deleting place:", err);
            res.status(500).json({ message: "Internal server error" });
        }
    });

    app.put("/Place/:id", async (req, res) => {
        try {
            const placeId = req.params.id;
            const { placeName, districtId } = req.body;
            let place = await Place.findByIdAndUpdate(placeId, { placeName, districtId }, { new: true });
            if (!place) {
                res.json({ message: "Place not found" });
            } else {
                res.json({ message: "Place updated successfully", place })
            }
        } catch (err) {
            console.error(err.message);
            res.status(500).send("Server error");
        }
    });

    const categorySchemeStructure = new mongoose.Schema({
        categoryName: {
            type: String,
            required: true
        },
    });

    const Category = mongoose.model("categoryCollection", categorySchemeStructure);

    app.post("/Category", async (req, res) => {
        try {
            const { categoryName } = req.body;

            let category = await Category.findOne({ categoryName });

            if (category) {
                return res.json({ message: "Category already exists" });
            }

            category = new Category({
                categoryName
            });

            await category.save();

            res.json({ message: "Category inserted successfully" });
        } catch (err) {
            console.error(err.message);
            res.status(500).send("Server error");
        }
    });

    app.get("/Category", async (req, res) => {
        try {
            const category = await Category.find();

            if (category.length === 0) {
                return res.send({ message: "Category not found", category: [] });
            } else {
                res.send({ category }).status(200);
            }
        } catch (err) {
            console.error("Error finding category:", err);
            res.status(500).json({ message: "Internal server error" });
        }
    });

    app.delete("/Category/:id", async (req, res) => {
        try {
            const categoryId = req.params.id;
            const deleteCategory = await Category.findByIdAndDelete(categoryId);

            if (!deleteCategory) {
                res.json({ message: "Category not found" });
            } else {
                res.json({ message: "Category deleted successfully", deleteCategory })
            }
        } catch (err) {
            console.error("Error deleting category", err);
            res.status(500).json({ message: "Server error" });
        }
    });

    app.put("/Category/:id", async (req, res) => {
        try {
            const categoryId = req.params.id;
            const { categoryName } = req.body;

            let category = await Category.findByIdAndUpdate(categoryId, { categoryName }, { new: true });

            if (!category) {
                res.json({ message: "Category not found" });
            } else {
                res.json({ message: "Category updated successfully", category });
            }
        } catch (err) {
            console.error(err.message);
            res.status(500).send("Server error");
        }
    });


    const subcategorySchemaStructure = new mongoose.Schema({
        subcategoryName: {
            type: String,
            required: true
        },
        categoryId: {
            type: mongoose.Schema.Types.ObjectId,
            ref: "categoryCollection"
        }
    });

    const Subcategory = mongoose.model("subcategoryCollection", subcategorySchemaStructure);

    app.post("/Subcategory", async (req, res) => {
        try {
            const { subcategoryName, categoryId } = req.body;

            let subcategory = await Subcategory.findOne({ subcategoryName });

            if (subcategory) {
                return res.json({ message: "Subcategory already exists" });
            }

            subcategory = new Subcategory({
                subcategoryName,
                categoryId
            });

            await subcategory.save();

            res.json({ message: "Subcategory inserted successfully" });
        } catch (err) {
            console.error(err.message);
            res.status(500).send("Server error");
        }
    });

    app.get("/Subcategory", async (req, res) => {
        try {
            const subcategory = await Subcategory.find().populate("categoryId");

            if (subcategory.length === 0) {
                return res.send({ message: "Subcategory not found", subcategory: [] });
            } else {
                res.send({ subcategory }).status(200);
            }
        } catch (err) {
            console.error("Error finding subcategory:", err);
            res.status(500).json({ message: "Internal server error" });
        }
    });

    app.delete("/Subcategory/:id", async (req, res) => {
        try {
            const subcategoryId = req.params.id;
            const deleteSubcategory = await Subcategory.findByIdAndDelete(subcategoryId);

            if (!deleteSubcategory) {
                res.json({ message: "Subcategory not found" });
            } else {
                res.json({ message: "Subcategrory deleted successfully", deleteSubcategory })
            }
        } catch (err) {
            console.error("Error deleting subcategory", err);
            res.status(500).json({message: "Server error"});
        }
    });

    app.put("/Subcategory/:id", async (req, res) => {
        try {
            const subcategoryId = req.params.id;
            const { subcategoryName, categoryId } = req.body;
            let subcategory = await Subcategory.findByIdAndUpdate(subcategoryId, { subcategoryName, categoryId }, { new: true });
            if (!subcategory) {
                res.json({ message: "Subcategory not found" });
            } else {
                res.json({ message: "Subcategory updated successfully", subcategory })
            }
        } catch (err) {
            console.error(err.message);
            res.status(500).send("Server error");
        }
    });


    const adminschemaStructure = new mongoose.Schema({
        adminName: {
            type: String,
            required: true
        },
        adminEmail: {
            type: String,
            required: true
        },
        adminPassword: {
            type: String,
            required: true
        }
    });

    const Admin = mongoose.model("adminCollection", adminschemaStructure);

    app.post("/Admin", async (req, res) => {
        try {
            const { adminName, adminEmail, adminPassword } = req.body;

            let admin = await Admin.findOne({ adminEmail });

            if (admin) {
                return res.status(400).json({ error: [{ msg: "Admin already exists" }] });
            }

            admin = new Admin({
                adminName,
                adminEmail,
                adminPassword
            });

            await admin.save();

            res.json({ message: "Admin data inserted successfully" });
        } catch (err) {
            console.error(err.message);
            res.status(500).send("Server error");
        }
    });

        
    const brandSchemaStructure = new mongoose.Schema({
        brandName: {
            type: String,
            required: true
        }
    });

    const Brand = mongoose.model("brandCollection", brandSchemaStructure);

    app.post("/Brand", async (req, res) => {
        try {
            const { brandName } = req.body;

            let brand = await Brand.findOne({ brandName });

            if (brand) {
                return res.status(400).json({ message: "Brand already exists" });
            }

            brand = new Brand({
                brandName,
            });

            await brand.save();

            res.json({ message: "Brand inserted" })
        } catch (err) {
            console.error(err.message);
            res.status(500).send("Server error");
        }
    });

    app.get("/Brand", async (req, res) => {
        try {
            const brand = await Brand.find();

            if (brand.length === 0) {
                return res.send({ message: "Brand not found", brand: [] });
            } else {
                res.send({ brand }).status(200);
            }
        } catch (err) {
            console.error("Error finding category:", err);
            res.status(500).json({ message: "Internal server error" });
        }
    });

    app.delete("/Brand/:id", async (req, res) => {
        try {
            const brandId = req.params.id;
            const deleteBrand = await Brand.findByIdAndDelete(brandId);

            if (!deleteBrand) {
                res.json({ message: "Brand not found" });
            } else {
                res.json({ message: "Brand deleted successfully", deleteBrand })
            }
        } catch (err) {
            console.error("Error deleting category", err);
            res.status(500).json({ message: "Server error" });
        }
    });

    app.put("/Brand/:id", async (req, res) => {
        try {
            const brandId = req.params.id;
            const { brandName } = req.body;

            let brand = await Brand.findByIdAndUpdate(brandId, { brandName }, { new: true });

            if (!brand) {
                res.json({ message: "Brand not found" });
            } else {
                res.json({ message: "Brand updated successfully", brand });
            }
        } catch (err) {
            console.error(err.message); 
            res.status(500).send("Server error");
        }
    });

    const userSchemaStructure = new mongoose.Schema({
        userName: {
            type: String,
            required: true
        },
        userEmail: {
            type: String,
            required: true,
            unique: true
        },
        userPassword: {
            type: String,
            required: true
        },
        userContact: {
            type: String,
            required: true
        },
        userAddress: {
            type: String,
            required: true,
        },
        userImage: {
            type: String,
            required: true,
        },
        placeId: {
            type: mongoose.Schema.Types.ObjectId,
            ref: "placeCollection",
            required: true
        }
    })

    const User = mongoose.model("userCollection", userSchemaStructure);

    app.post("/User",upload.single('userImage'), async (req, res) => {
        try {
            const { userName, userEmail, userPassword, userContact, userAddress, placeId } = req.body;
            const file = req.file;

            let user = await User.findOne({ userEmail });

            if (user) {
                res.json({ message: "User already exists" });
            }

            const imagePath = `http://127.0.0.1:${port}/images/${file.filename}`;

            user = new User({
                userName,
                userEmail,
                userPassword,
                userContact,
                userAddress,
                placeId,
                userImage: imagePath,
            });

            await user.save();

            res.json({ message: "User registration completed successfully" });
        } catch (err) {
            console.error(err.message);
            res.status(500).send("Server error");
        }
    });

    const productSchemaStructure = new mongoose.Schema({
        productName:{
            type: String,
            required: true
        },
        productDescription:{
            type: String,
            required: true
        },
        subcategoryId:{
            type: mongoose.Schema.Types.ObjectId,
            ref: "subcategoryCollection"
        },
        brandId:{
            type: mongoose.Schema.Types.ObjectId,
            ref: "brandCollection"
        },
        price:{
            type: String,
            required: true
        }
    });

    const Product = mongoose.model("productCollection", productSchemaStructure);

    app.post("/Product", async (req, res) =>{
        try{
            const {productName, productDescription,subcategoryId, brandId, price} = req.body;

            let product = await Product.findOne({productName});

            if(product){
            return res.json({message: "Product alreacy exists"});
            }
            
            product = new Product({
                productName,
                productDescription,
                subcategoryId,
                brandId,
                price
            });

            await product.save();

            res.json({message: "Product added successfully"});

        } catch(err){
            console.error(err.message);
            res.status(500).send("Server error");
        }
    });

    app.get("/Product", async (req,res) =>{
        try{
            const product = await Product.find().populate({path: "subcategoryId", populate: {path: "categoryId"}}).populate("brandId");

            if(product.length === 0){
                return res.json({message: "Products not found", product: []});
            } else{
                res.send({product}).status(200);
            }
        } catch(err){
            res.send(500).json({message: "Internal server error"});
        }
    });

    app.delete("/Product/:id", async (req, res) =>{
        try{
            const productId = req.params.id;
            const deleteProduct = await Product.findByIdAndDelete(productId);

            if(!deleteProduct){
                res.json({message: "Product not found"});
            } else{
                res.json({message: "Product deleted successfully", deleteProduct})
            }
        } catch(err){
            console.error("Error deleting product", err);
            res.status(500).json({message: "Server error"});
        }
    });

    app.put("/Product/:id", async (req, res) =>{
        try{
            const productId = req.params.id;
            const {productName, productDescription,subcategoryId, brandId, price} = req.body;

            let product = await Product.findByIdAndUpdate(productId, {productName, productDescription,subcategoryId, brandId, price}, {new : true});
            if(!product){
                res.json({message : "Product not found"});
            } else{
                res.json({message: "Product updated successfully", product});
            }

        } catch(err){
            console.error(err.message);
            res.status(500).send("Server error");
        }
    });



    const itemSchema = new mongoose.Schema({
        itemName: {
            type: String,
            required: true,
            unique: true
        },
        itemImage: {
            type: String,
            required: true
        }
    });

    const Item = mongoose.model("itemCollection", itemSchema);


    app.post("/Item",upload.single('photo'), async (req, res) => {
        try {
            const { itemName } = req.body;
            const file = req.file;

            let item = await Item.findOne({ itemName });
            if (item) {
                return res.status(400).json({ message: "Item already exists" });
            }

            const imagePath = `http://127.0.0.1:${port}/images/${file.filename}`;
            
            item = new Item({ itemName,
                itemImage: imagePath
            });
            await item.save();

            res.json({ message: "Item inserted" });
        } catch (err) {
            console.error(err.message);
            res.status(500).send("Server error");
        }
    });

    app.get("/Item", async (req, res) => {
        try {
            const items = await Item.find();

            if (items.length === 0) {
                return res.send({ message: "No items found", item: [] });
            } else {
                res.status(200).send({ item: items });
            }
        } catch (err) {
            console.error("Error fetching items:", err);
            res.status(500).json({ message: "Internal server error" });
        }
    });


    app.delete("/Item/:id", async (req, res) => {
        try {
            const itemId = req.params.id;
            const deletedItem = await Item.findByIdAndDelete(itemId);

            if (!deletedItem) {
                res.json({ message: "Item not found" });
            } else {
                res.json({ message: "Item deleted successfully", deletedItem });
            }
        } catch (err) {
            console.error("Error deleting item:", err);
            res.status(500).json({ message: "Server error" });
        }
    });


    app.put("/Item/:id", async (req, res) => {
        try {
            const itemId = req.params.id;
            const { itemName } = req.body;

            const updatedItem = await Item.findByIdAndUpdate(
                itemId,
                { itemName },
                { new: true }
            );

            if (!updatedItem) {
                res.json({ message: "Item not found" });
            } else {
                res.json({ message: "Item updated successfully", updatedItem });
            }
        } catch (err) {
            console.error("Error updating item:", err);
            res.status(500).send("Server error");
        }
    });

    const sizeSchema = new mongoose.Schema({
        sizeName: {
            type: String,
            required: true,
        }
    });

    const Size = mongoose.model("sizeCollection", sizeSchema);

    app.post("/Size", async (req, res)=>{
        try{
            const {sizeName} = req.body;

            let size = await Size.findOne({sizeName});

            if(size){
                return res.status(400).json({message: " Size already exists"});
            }

            size = new Size({sizeName});
            await size.save();

            res.json({message: "Size inserted"});
        } catch(err) {
            console.error(err.message);
            res.status(500).send("Server error");
        }
    });

    app.get("/Size", async (req, res) =>{
        try{
            const size = await Size.find();

            if(size.length === 0) {
                return res.send({message: "No items found", item: []});
            } else{
                res.status(200).send({size});
            }
        } catch (err){
            res.send(500).json({message: "Inetrnal server error"});
        }
    });

    app.delete("/Size/:id", async (req, res) =>{
        try{
            const sizeId = req.params.id;
            const sizeDelete = await Size.findByIdAndDelete(sizeId);

            if(!sizeDelete){
                res.json({message: "Size not found"});
            } else{
                res.json({message: "Size deleted successfully"});
            }
        } catch(err){
            console.error("Error deleting size", err);
            res.status(500).json({message: "Server error"});
        }
    });
    app.put("/Size/:id", async (req, res) =>{
        try{
            const sizeId = req.params.id;
            const {sizeName} = req.body;

            let size = await Size.findByIdAndUpdate(sizeId,{sizeName},{new: true});

            if(!size){
                res.json({message: "Size not found"});
            } else{
                res.json({message: "Size updated successfully", size});
            }
        } catch(err) {
            console.error(err.message);
            res.status(500).json({message: "Server error"});
        }
    });

    const colorSchema = new mongoose.Schema({
        colorName: {
            type: String,
            required: true,
        }
    });


    const Color = mongoose.model("colorCollection", colorSchema);


    app.post("/Color", async (req, res) => {
        try {
            const { colorName } = req.body;

            let color = await Color.findOne({ colorName });

            if (color) {
                return res.status(400).json({ message: "Color already exists" });
            }

            color = new Color({ colorName });
            await color.save();

            res.json({ message: "Color inserted" });
        } catch (err) {
            console.error(err.message);
            res.status(500).send("Server error");
        }
    });


    app.get("/Color", async (req, res) => {
        try {
            const color = await Color.find();

            if (color.length === 0) {
                return res.send({ message: "No items found", color: [] });
            } else {
                res.status(200).send({ color });
            }
        } catch (err) {
            console.error(err.message);
            res.status(500).json({ message: "Internal server error" });
        }
    });


    app.delete("/Color/:id", async (req, res) => {
        try {
            const colorId = req.params.id;
            const colorDelete = await Color.findByIdAndDelete(colorId);

            if (!colorDelete) {
                res.json({ message: "Color not found" });
            } else {
                res.json({ message: "Color deleted successfully", colorDelete });
            }
        } catch (err) {
            console.error("Error deleting color", err);
            res.status(500).json({ message: "Server error" });
        }
    });


    app.put("/Color/:id", async (req, res) => {
        try {
            const colorId = req.params.id;
            const { colorName } = req.body;

            let color = await Color.findByIdAndUpdate(colorId, { colorName }, { new: true });

            if (!color) {
                res.json({ message: "Color not found" });
            } else {
                res.json({ message: "Color updated successfully", color });
            }
        } catch (err) {
            console.error(err.message);
            res.status(500).json({ message: "Server error" });
        }
    });



    const genderSchema = new mongoose.Schema({
        genderName: {
            type: String,
            required: true,
        }
    });

    const Gender = mongoose.model("genderCollection", genderSchema);


    app.post("/Gender", async (req, res) => {
        try {
            const { genderName } = req.body;

            let gender = await Gender.findOne({ genderName });

            if (gender) {
                return res.status(400).json({ message: "Gender already exists" });
            }

            gender = new Gender({ genderName });
            await gender.save();

            res.json({ message: "Gender inserted" });
        } catch (err) {
            console.error(err.message);
            res.status(500).send("Server error");
        }
    });


    app.get("/Gender", async (req, res) => {
        try {
            const gender = await Gender.find();

            if (gender.length === 0) {
                return res.send({ message: "No items found", gender: [] });
            } else {
                res.status(200).send({ gender });
            }
        } catch (err) {
            console.error(err.message);
            res.status(500).json({ message: "Internal server error" });
        }
    });

    app.delete("/Gender/:id", async (req, res) => {
        try {
            const genderId = req.params.id;
            const genderDelete = await Gender.findByIdAndDelete(genderId);

            if (!genderDelete) {
                res.json({ message: "Gender not found" });
            } else {
                res.json({ message: "Gender deleted successfully" });
            }
        } catch (err) {
            console.error("Error deleting gender", err);
            res.status(500).json({ message: "Server error" });
        }
    });

    app.put("/Gender/:id", async (req, res) => {
        try {
            const genderId = req.params.id;
            const { genderName } = req.body;

            let gender = await Gender.findByIdAndUpdate(genderId, { genderName }, { new: true });

            if (!gender) {
                res.json({ message: "Gender not found" });
            } else {
                res.json({ message: "Gender updated successfully", gender });
            }
        } catch (err) {
            console.error(err.message);
            res.status(500).json({ message: "Server error" });
        }
    });
