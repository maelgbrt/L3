//Creation des routes 
const express = require('express');
const path = require('path') ;
const cors = require('cors');

const { country_sales,supplier_sales, product_sales} = require('./aggregation.js');


const app = express();
app.use(express.json());
app.use(cors());

const port = 3000; 


// app.get('/', (req, res) => {
//   res.send('Hello World!');
// });

// JSON 

// // URL MongoDB et base de données
const { MongoClient } = require('mongodb');
const mongoUrl = 'mongodb://localhost:27017'; 
const dbName = 'tp2';

// ////API
// Route pour rechercher un produit par ID
app.get('/product/:productID', async (req, res) => {
    const productID = parseInt(req.params.productID, 10); 
    if (isNaN(productID)) {
        return res.status(400).json({ error: 'Invalid productID.' });
    }

    let client;
    try {
        client = new MongoClient(mongoUrl);
        await client.connect();
        console.log('Connected to MongoDB');

        const db = client.db(dbName);
        const collection = db.collection('products');

        // Recherche dans MongoDB
        const product = await collection.findOne({ productID }); 
        if (product) {
            res.json(product);
        } else {
            res.status(404).json({ error: 'Product not found' });
        }
    } catch (err) {
        console.error('Error:', err);
        res.status(500).json({ error: 'Internal Server Error' });
    } finally {
        if (client) {
            await client.close();
        }
    }
});




app.get('/supplier/:supplierID',async (req,res) => {

    //Recup de SupplierID et verif que ça soit un nombre
    const SupplierID = parseInt(req.params.supplierID);
    if (isNaN(SupplierID)){
        return res.status(400).json({ error : 'Invalid supplierID'})
    }


    let client;
    try {

        // se connecte a mongodb
        client = new MongoClient(mongoUrl);
        await client.connect();
        console.log('Connected to MongoDB');

        const db = client.db(dbName);
        const collection = db.collection('suppliers');

        // Recherche dans MongoDB
        const supplier = await collection.findOne({ SupplierID }); 
        if (supplier) {
            res.json(supplier);
        } else {
            res.status(404).json({ error: 'Supplier not found' });
        }
    } catch (error) {
        
    }

})





app.get('/customer/:customerID',async (req,res) => {

    //Recup de CustomerID et verif que ça soit un string
    const CustomerID = req.params.customerID;
    if (CustomerID != CustomerID.toUpperCase()){
        return res.status(400).json({ error : `Invalid customerID : ${CustomerID}`});
    }


    let client;
    try {

        // se connecte a mongodb
        client = new MongoClient(mongoUrl);
        await client.connect();
        console.log('Connected to MongoDB');

        const db = client.db(dbName);
        const collection = db.collection('customers');

        // Recherche dans MongoDB
        const customer = await collection.findOne({ CustomerID }); 
        if (customer) {
            res.json(customer);
        } else {
            res.status(404).json({ error: 'Customer not found' });
        }
    } catch (error) {
        
    }

})






app.get('/order/:orderID',async (req,res) => {

    //Recup de CustomerID et verif que ça soit un string
    const OrderID = parseInt(req.params.orderID);
    if (isNaN(OrderID)){
        return res.status(400).json({ error : 'Invalid orderID'})
    }

    let client;
    try {
        // se connecte a mongodb
        client = new MongoClient(mongoUrl);
        await client.connect();
        console.log('Connected to MongoDB');

        const db = client.db(dbName);
        const collection = db.collection('orders');

        // Recherche dans MongoDB
        const order = await collection.findOne({ OrderID }); 
        if (order) {
            res.json(order);
        } else {
            res.status(404).json({ error: 'Order not found' });
        }
    } catch (error) {
        
    }

})







app.get('/country_sales', async (req,res) => {


    let client;
    try {
        // se connecte a mongodb
        client = new MongoClient(mongoUrl);
        await client.connect();
        console.log('Connected to MongoDB');

        const db = client.db(dbName);
        const data = await db.collection('orders').aggregate(country_sales).toArray();

        if (data) {   
            res.json(data);
        } else {
            res.status(404).json({ error: 'Erreur Pipeline' });
        }
    } catch (error) {
        
    }

})



app.get('/supplier_sales', async (req,res) => {


    let client;
    try {
        // se connecte a mongodb
        client = new MongoClient(mongoUrl);
        await client.connect();
        console.log('Connected to MongoDB');

        const db = client.db(dbName);
        const data = await db.collection('orders').aggregate(supplier_sales).toArray();

        if (data) {   
            res.json(data);
        } else {
            res.status(404).json({ error: 'Erreur Pipeline' });
        }
    } catch (error) {
        
    }

})





app.get('/products_sales', async (req,res) => {


    let client;
    try {
        // se connecte a mongodb
        client = new MongoClient(mongoUrl);
        await client.connect();
        console.log('Connected to MongoDB');

        const db = client.db(dbName);
        const data = await db.collection('orders').aggregate(product_sales).toArray();

        if (data) {   
            res.json(data);
        } else {
            res.status(404).json({ error: 'Erreur Pipeline' });
        }
    } catch (error) {
        
    }

})




app.use(express.static(path.join(__dirname, 'www')));
// Route par defaut pour renvoyer index.html
app.get('/', (req, res) => {
res.sendFile(path.join(__dirname, 'www', 'index.html'));
});




// Lancement du serveur
app.listen(port, () => {
    console.log(`API server is running on http://localhost:${port}`);
});

