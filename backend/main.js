// const express = require('express')
// const cors = require('cors')
// const bodyParser = require('body-parser')


// const app = express()
// app.use(cors())
// app.use(bodyParser.json())

// let saved = [
//     {id: 1, name: 'Laptop Tuf Gaming', price: 30000000, stock: 20}
// ]


// app.get('/product', (req, res) => {
//     res.json({massage: 'Product List', data: saved})
// })

// app.get('/product/:id', (req, res) => {
//     const id = parseInt(req.params.id)
//     const product = saved.find(p => p.id === id)
//     if (!product) {
//         return res.status(404).json({ message: 'Product not found' });
//     }
//     res.json({massage: "Product found", data: product})
// })

// app.post('/product', (req, res) => {
//     const {name, price, stock} = req.body
//     const id = saved.length + 1
//     const newProduct = {id: id, name, price, stock}
//     saved.push(newProduct)
//     res.json({ message: 'Product added successfully', data: newProduct });
// })

// app.put('/product/:id', (req, res) => {
//     const id = parseInt(req.params.id)
//     const {name, price, stock} = req.body
//     const updateProduct = saved.find(u => u.id === id)
//     if (!updateProduct) {
//         return res.status(404).json({ message: 'Product not found' });
//     }


//     updateProduct.name = name
//     updateProduct.price = price
//     updateProduct.stock = stock
//     res.json({ message: 'Product updated successfully', data: updateProduct });
// })

// app.delete('/product/:id', (req, res) => {
//     const id = parseInt(req.params.id)
//     const hapus = saved.filter(d => d.id !== id)
//     saved = hapus
//     res.json({ message: 'Product delete successfully'});
// })

// app.listen(3000, () => {
//     console.log('Server is running on port 3000')
// })


const express = require('express')
const cors = require('cors')
const midtrans = require('midtrans-client')
require('dotenv').config()


const app = express()
app.use(express.json())
app.use(cors())


const snap = new midtrans.Snap({
    isProduction : false,
    serverKey : process.env.SERVER_KEY,
})

app.post('/create_transaction', async (req, res) => {
    try {
        const { transaction_details, customer_details } = req.body;

        const param = {
            transaction_details: {
                order_id: transaction_details.order_id,
                gross_amount: transaction_details.gross_amount
            },
            customer_details: {
                first_name: customer_details.first_name,
                phone: customer_details.phone
            }
        };

        const transaction = await snap.createTransaction(param);
        res.json({ token: transaction.token });
    } catch (error) {
        console.error(error);
        res.status(500).json({ message: 'Gagal membuat transaksi', error: error.message });
    }
});

app.listen(3000, () => {
    console.log('Server is running on port 3000')
})