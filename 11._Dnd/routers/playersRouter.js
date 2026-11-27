import db from '../database/connection.js';
import { Router } from 'express';

const router = Router();


// prepare gives us the StatementSync object which has:
// 1. get       -> returns an object, the row
// 2. all       -> returns an array, all rows that match
// 3. iterate   -> an iterator that we can call .next() on
// 4. run       -> { changes, lastInsertRowid } — for INSERT/UPDATE/DELETE


router.get('/players', (req, res) => {
    const result = db.prepare('SELECT * FROM players;').all();

    res.send({ data: result});
});

router.post('/players', async (req, res) => {
    const { name, role } = req.body || {};

    if (!name) {
        return res.status(400).send({ errorMessage: "The key `name` must be defined in the body" });
    }

    try {
        const result = db.prepare(`INSERT INTO players (name, role) VALUES (?, ?)`).run(name, role || 'player');

        res.send({ data: result });
    } catch (error) {
        console.log(error);

        res.status(500).send({ errorMessage: "Error in creating a new player" });
    }
});



export default router;
