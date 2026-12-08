import express from 'express' ;
const app = express();
const port = 3000;
import {get_products} from './code.js';

app.get('/', (req, res) => {
  res.send('Hello World!');
});

app.get('/products', async (req, res) => {
  try {
    const products = await get_products();
    res.json(products); // .json() est idéal pour envoyer des tableaux/objets
  } catch (error) {
    res.status(500).send("Erreur serveur");
  }
});

app.listen(port, () => {
  console.log(`Example app listening on port ${port}`);
});