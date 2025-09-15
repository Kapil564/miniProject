import express from 'express';
import Entry from '../model/Task.model.js';
import { protect } from '../middleware/auth.middleware.js';
const router = express.Router();

router.get('/', protect, async (req, res) => {
  try {
    const entries = await Entry.find({ userId: req.user.id }).sort({ date: -1 });
    res.json(entries);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Server Error' });
  }
});

router.get('/:id', protect, async (req, res) => {
  try {
    const entry = await Entry.findById(req.params.id);
    if (!entry) {
      return res.status(404).json({ message: 'Entry not found' });
    }
    if (entry.userId.toString() !== req.user.id) {
      return res.status(401).json({ message: 'Not authorized' });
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

router.post('/', protect, async (req, res) => {
  try {
    const { content, date } = req.body;
    
    if (!content || !date) {
      return res.status(400).json({ message: 'Please provide content and date' });
    }
    
    const newEntry = new Entry({
      userId: req.user.id,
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

router.put('/:id', protect, async (req, res) => {
  try {
    const { content, date } = req.body;

    let entry = await Entry.findById(req.params.id);

    if (!entry) {
      return res.status(404).json({ message: 'Entry not found' });
    }

    if (entry.userId.toString() !== req.user.id) {
      return res.status(401).json({ message: 'Not authorized' });
    }

    entry.content = content || entry.content;
    entry.date = date ? new Date(date) : entry.date;
    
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

router.delete('/:id', protect, async (req, res) => {
  try {

    const entry = await Entry.findById(req.params.id);
    if (!entry) {
      return res.status(404).json({ message: 'Entry not found' });
    }
    if (entry.userId.toString() !== req.user.id) {
      return res.status(401).json({ message: 'Not authorized' });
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
