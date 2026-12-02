import express from 'express';
import cors from 'cors';
import crypto from 'node:crypto';
import fs from 'node:fs';
import path from 'node:path';

const app = express();
const port = 3001;
const dataPath = path.join(process.cwd(), 'public', 'data.json');

app.use(cors());
app.use(express.json());

type DataFile = {
  content: Record<string, unknown>;
  testimonials: Array<Record<string, unknown>>;
};

const readData = (): DataFile => JSON.parse(fs.readFileSync(dataPath, 'utf8')) as DataFile;

const writeData = (data: DataFile) => {
  const tempPath = `${dataPath}.tmp`;
  fs.writeFileSync(tempPath, JSON.stringify(data, null, 2));
  fs.renameSync(tempPath, dataPath);
};

app.get('/api/content', (_req, res) => {
  res.json(readData().content);
});

app.post('/api/content', (req, res) => {
  const data = readData();
  data.content = { ...data.content, ...req.body };
  writeData(data);
  res.json({ success: true });
});

app.get('/api/testimonials', (_req, res) => {
  res.json(readData().testimonials);
});

app.post('/api/testimonials', (req, res) => {
  const { name, email, content } = req.body as {
    name?: string;
    email?: string;
    content?: string;
  };

  if (!name?.trim() || !email?.trim() || !content?.trim()) {
    res.status(400).json({ error: 'Name, email, and testimonial content are required.' });
    return;
  }

  const data = readData();
  const normalizedEmail = email.trim().toLowerCase();
  const hash = crypto.createHash('md5').update(normalizedEmail).digest('hex');

  data.testimonials.push({
    id: Date.now(),
    name: name.trim(),
    role: 'Client',
    content: content.trim(),
    avatar: `https://www.gravatar.com/avatar/${hash}?d=identicon&s=200`,
    email: normalizedEmail,
  });

  writeData(data);
  res.status(201).json({ success: true });
});

app.get('/api/health', (_req, res) => {
  res.json({ ok: true });
});

app.listen(port, () => {
  console.log(`API server listening at http://localhost:${port}`);
});
