import express from 'express';

const app = express();

app.use(express.json());

import playersRouter from './routers/playersRouter.js';
app.use(playersRouter);


const PORT = process.env.PORT || 8080;

app.listen(PORT, () => {
    console.log("Server is running on port", PORT);
});
