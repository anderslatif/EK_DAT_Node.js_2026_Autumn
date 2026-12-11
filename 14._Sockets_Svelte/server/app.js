import 'dotenv/config';
import express from 'express';

const app = express();

app.use(express.json());

import cors from 'cors';
app.use(cors({
    origin: "http://localhost:5173",
    credentials: true
}));

import session from 'express-session';

const sessionMiddleware = session({
  secret: process.env.SESSION_SECRET,
  resave: false,
  saveUninitialized: false,
  cookie: { secure: false }
});

app.use(sessionMiddleware);

import nicknamesRouter from './routers/nicknamesRouter.js';
app.use(nicknamesRouter);

import http from 'http';

const server = http.createServer(app);

import { Server } from 'socket.io';

const io = new Server(server, {
    cors: {
        origin: "http://localhost:5173",
        credentials: true
    }
});

io.engine.use(sessionMiddleware);

io.on("connection", (socket) => {
    console.log("A socket connected", socket.id);

    socket.on("client-sent-color", (data) => {

        const session = socket.request.session;

        session.colorChangeCounter = (session.colorChangeCounter || 0) + 1;
        session.save();

        data.colorChangeCounter = session.colorChangeCounter;

        data.nickname = session.nickname;

        // updates ALL sockets
        io.emit("server-sent-color", data);

        // update all OTHER sockets BUT itself
        // socket.broadcast.emit("server-sent-color", data);

        // updates ONLY the socket ITSELF
        // socket.emit("server-sent-color", data);
    });

    socket.on("disconnect", () => {
        console.log("Socket left with id", socket.id);
    });

});



const PORT = process.env.PORT ?? 8080;

// http://localhost:8080/socket.io/socket.io.js

server.listen(PORT, () => {
    console.log("Server is running on port", PORT);
});
