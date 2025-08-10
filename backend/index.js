import express from 'express';
import { fileURLToPath } from 'url';
import usersRoutes from './Routs/users.js';
import ordersRoutes from './Routs/orders.js';
import { dirname } from 'path';
import productsRoutes from './Routs/products.js';
import cors from 'cors';
import path from 'path';

const app = express();
const PORT = 3000;
const __fileName = fileURLToPath(import.meta.url);
const __dirname = dirname(__fileName);

app.use(cors());
app.use(express.json());
app.use(express.urlencoded({extended:true}))
app.use(express.static(path.join(__dirname, 'public')))
app.use('/users', usersRoutes);
app.use('/products', productsRoutes);
app.use('/orders', ordersRoutes)




app.listen(PORT, () => {
    console.log(`server started on port ${PORT}`)
})
