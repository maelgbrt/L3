// tri = [1,2,3,4,5,6,7,8,9];

// function tri_inverse(liste){
//     new_liste = [];
//     liste.sort((a,b)=> b-a);
//     afficher_list(liste);
// }

// function afficher_list(liste){
//     liste.forEach(elm => {
//         console.log(elm);
//     })
// }

// tri_inverse(tri);

// // QUESTION 2
// function comprendPasLaQuestion (liste){
//     new_list = liste.map(elmt => 
//         elmt*2
//     );
    
//     return new_list.reduce((acc,elmt)=> acc+ elmt,0)   
// }

// console.log(comprendPasLaQuestion(tri));
import { MongoClient } from 'mongodb';

const mongoUrl = 'mongodb://localhost:27017'; 
const dbName = 'td4';

export async function get_products() {
    let client;
    try {
        client = new MongoClient(mongoUrl);
        await client.connect();
        console.log('Connecté à MongoDB pour get_products');

        const db = client.db(dbName);
        const collection = db.collection('orders'); 

        const products = await collection.find({}).toArray();
        
        return products;
    } catch (err) {
        console.error('Erreur lors de la récupération des produits:', err);
        return [];
    } finally {
        if (client) {
            await client.close();
        }
    }
}

// Pour tester et afficher le résultat dans la console :
get_products().then(data => {
    console.log("Résultats :", data);
});