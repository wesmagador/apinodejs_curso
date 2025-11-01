import express from 'express';
import dotenv from 'dotenv';
import productsRouter from "./routes/products.js";

dotenv.config();

const app = express();
app.use(express.json());

app.use('/products', productsRouter);

const PORT = process.env.PORT;

app.get("/health", (req, res) => res.json({ ok: true }));

app.listen(PORT, () => {
    console.log(`API está rodando na porta ${PORT}`);
})