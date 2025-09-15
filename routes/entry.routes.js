import express from 'express';
import Entry from '../model/Task.model.js';
const router = express.Router();

router.get('/', async (req, res) => {
  try {
    const entries = await Entry.find().sort({ date: -1 });
    res.json(entries);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Server Error' });
  }
});

router.get('/:id', async (req, res) => {
  try {
    const entry = await Entry.findById(req.params.id);
    if (!entry) {
      return res.status(404).json({ message: 'Entry not found' });
    }
    res.json(entry);
  } catch (error) {
    console.error(error);
    if (error.kind === 'ObjectId') {
      return res.status(404).json({ message: 'Entry not found' });
    }
    res.status(500).json({ message: 'Server Error' });
  }
});

router.post('/', async (req, res) => {
  try {
    const { content, date, userId } = req.body;
    
    if (!content || !date) {
      return res.status(400).json({ message: 'Please provide content and date' });
    }
    
    const newEntry = new Entry({
      userId: userId || null,
      content,
      date: new Date(date)
    });
    
    const savedEntry = await newEntry.save();
    res.status(201).json(savedEntry);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Server Error' });
  }
});

router.put('/:id', async (req, res) => {
  try {
    const { content, date, userId } = req.body;

    let entry = await Entry.findById(req.params.id);

    if (!entry) {
      return res.status(404).json({ message: 'Entry not found' });
    }

    entry.content = content || entry.content;
    entry.date = date ? new Date(date) : entry.date;
    if (userId) {
      entry.userId = userId;
    }
    
    const updatedEntry = await entry.save();
    res.json(updatedEntry);
  } catch (error) {
    console.error(error);
    if (error.kind === 'ObjectId') {
      return res.status(404).json({ message: 'Entry not found' });
    }
    res.status(500).json({ message: 'Server Error' });
  }
});

router.delete('/:id', async (req, res) => {
  try {
    const entry = await Entry.findById(req.params.id);
    if (!entry) {
      return res.status(404).json({ message: 'Entry not found' });
    }
    
    await entry.deleteOne();
    res.json({ message: 'Entry removed' });
  } catch (error) {
    console.error(error);
    if (error.kind === 'ObjectId') {
      return res.status(404).json({ message: 'Entry not found' });
    }
    res.status(500).json({ message: 'Server Error' });
  }
});

export default router;
