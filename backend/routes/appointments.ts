// backend/routes/appointments.ts
import express from 'express';
import { connectToDatabase } from '../db';

const router = express.Router();

router.post('/', async (req, res) => {
  try {
    const db = await connectToDatabase();
    const collection = db.collection('appointments');
    const result = await collection.insertOne(req.body);
    res.status(201).json({ message: 'Appointment saved!', id: result.insertedId });
  } catch (err) {
    res.status(500).json({ error: 'Failed to save appointment.' });
  }
});

router.get('/', async (_req, res) => {
  try {
    const db = await connectToDatabase();
    const collection = db.collection('appointments');
    const appointments = await collection.find().toArray();
    res.json(appointments);
  } catch (err) {
    res.status(500).json({ error: 'Failed to fetch appointments.' });
  }
});

export default router;
