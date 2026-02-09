import express from 'express';
import cors from 'cors';
import { createServer } from 'http'; // In-built module
import { Server } from 'socket.io'; // Socket server
import 'dotenv/config';

import connectDB from './configs/mongoDB.js';
import productRoutes from './routes/productRoutes.js';
import contactRouter from './routes/ContactRoute.js';
import userRouter from './routes/userRoute.js';
import orderRouter from './routes/orderRoute.js';

const app = express();
const port = process.env.PORT || 4000;

// 1. Create HTTP Server (Socket.io requirements)
const httpServer = createServer(app);

// 2. Initialize Socket.io with CORS
const io = new Server(httpServer, {
  cors: {
    origin: ["http://localhost:5173", "http://localhost:5174"], // Apne frontend ka URL yahan check karein
    methods: ["GET", "POST"]
  }
});

connectDB();

// Middleware
app.use(cors());
app.use(express.json({ limit: '50mb' })); 
app.use(express.urlencoded({ extended: true, limit: '50mb' }));

// 3. Socket Logic & Middleware
app.set('socketio', io); // Isse hum controllers mein 'req.app.get("socketio")' use kar payenge

io.on('connection', (socket) => {
    console.log('Admin Connected to Socket:', socket.id);
    
    socket.on('disconnect', () => {
        console.log('Admin Disconnected');
    });
});

// Routes
app.use('/api/user', userRouter);
app.use('/api/products', productRoutes);
app.use('/api/contact', contactRouter);
app.use('/api/order', orderRouter);
app.use('/uploads', express.static('uploads'));

app.get('/', (req, res) => res.send('GBS API Working with Sockets'));

// 4. LISTEN using httpServer (IMPORTANT!)
httpServer.listen(port, () => {
    console.log(`Server running on port ${port}`);
});