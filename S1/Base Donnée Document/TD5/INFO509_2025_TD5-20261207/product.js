import { MongoClient } from 'mongodb';

const mongoUrl = 'mongodb://localhost:27017'; 
const dbName = 'td4';
const ProductID = 11 ;

    let client;
    try {
        client = new MongoClient(mongoUrl);
        await client.connect();
        console.log('Connecté à  MongoDB');

        const db = client.db(dbName);
        const collection = db.collection('orders');

        // Execution de la requête 
        const product = await collection.findOne({ProductID}); 
        if (product) {
            console.log(product) ;
        } else {
            console.log("Error in findOne") ;
        }
    } catch (err) {
        console.error('Erreur de connexion a MongoDB:', err);
    } finally {
        if (client) {
            await client.close();
        }
    }//fin try


