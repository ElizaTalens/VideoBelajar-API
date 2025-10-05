// server.js (ESM)
import express from 'express';
import cors from 'cors';
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname  = path.dirname(__filename);

const app = express();
app.use(cors());
app.use(express.json());

const DB_PATH = path.join(__dirname, 'db.orders.json');

function loadDB() {
  if (!fs.existsSync(DB_PATH)) {
    fs.writeFileSync(DB_PATH, JSON.stringify({ orders: [] }, null, 2));
  }
  return JSON.parse(fs.readFileSync(DB_PATH, 'utf-8'));
}
function saveDB(db) { fs.writeFileSync(DB_PATH, JSON.stringify(db, null, 2)); }
function nextId(orders) {
  const max = orders.reduce((m, it) => Math.max(m, Number(it.id) || 0), 0);
  return (max + 1).toString();
}

// Routes
app.get('/orders', (req, res) => {
  const db = loadDB();
  let out = db.orders;
  const q = (req.query.q || '').toLowerCase().trim();
  const status = (req.query.status || '').trim();
  if (status && status !== 'all') out = out.filter(o => o.status === status);
  if (q) out = out.filter(o => (o.title || '').toLowerCase().includes(q) || String(o.id).includes(q));
  res.json(out);
});

app.get('/orders/:id', (req, res) => {
  const db = loadDB();
  const found = db.orders.find(o => String(o.id) === req.params.id);
  if (!found) return res.status(404).json({ message: 'Not found' });
  res.json(found);
});

app.post('/orders', (req, res) => {
  const db = loadDB();
  const { title, price, paidAt, status } = req.body || {};
  if (!title) return res.status(400).json({ message: 'title wajib' });

  const item = {
    id: nextId(db.orders),
    title,
    price: Number(price || 0),
    paidAt: paidAt || new Date().toISOString(),
    status: status || 'pending',
  };
  db.orders.unshift(item);
  saveDB(db);
  res.status(201).json(item);
});

app.put('/orders/:id', (req, res) => {
  const db = loadDB();
  const idx = db.orders.findIndex(o => String(o.id) === req.params.id);
  if (idx === -1) return res.status(404).json({ message: 'Not found' });

  const merged = { ...db.orders[idx], ...req.body, id: db.orders[idx].id };
  if (!merged.title) return res.status(400).json({ message: 'title wajib' });
  merged.price = Number(merged.price || 0);
  db.orders[idx] = merged;
  saveDB(db);
  res.json(db.orders[idx]);
});

app.delete('/orders/:id', (req, res) => {
  const db = loadDB();
  const before = db.orders.length;
  db.orders = db.orders.filter(o => String(o.id) !== req.params.id);
  if (db.orders.length === before) return res.status(404).json({ message: 'Not found' });
  saveDB(db);
  res.json({ ok: true });
});

// seed 
app.post('/seed', (req, res) => {
  const sample = {
    orders: [
      { id: '1', title: 'Belajar Office Dasar', price: 300000, paidAt: '2023-06-10T07:17:00Z', status: 'success' },
      { id: '2', title: 'Desain Canva Untuk Pemula', price: 250000, paidAt: '2023-06-11T09:00:00Z', status: 'pending' },
      { id: '3', title: 'UI/UX Fundamental',        price: 450000, paidAt: '2023-06-12T10:00:00Z', status: 'unpaid' },
    ]
  };
  saveDB(sample);
  res.json({ ok: true, count: sample.orders.length });
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => console.log(`API running on http://localhost:3000`));
