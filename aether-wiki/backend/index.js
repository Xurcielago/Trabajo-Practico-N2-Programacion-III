const express = require('express');
const cors = require('cors');

const app = express();
const PORT = 3000;

// Middlewares
app.use(cors());
app.use(express.json());

// Base de datos en memoria (temporal)
let articles = [
  {
    id: 1,
    title: "Las Arpías",
    category: "Razas",
    content: "Las Emisarias del Cielo desafían el arquetipo del ave sabia..."
  }
];

// Rutas
app.get('/api/articles', (req, res) => {
  res.json(articles);
});

app.get('/api/articles/:id', (req, res) => {
  const article = articles.find(a => a.id === parseInt(req.params.id));
  if (!article) return res.status(404).json({ error: 'Artículo no encontrado' });
  res.json(article);
});

app.post('/api/articles', (req, res) => {
  const { title, category, content } = req.body;
  
  if (!title || !content) {
    return res.status(400).json({ error: 'Título y contenido son obligatorios' });
  }
  
  const newArticle = {
    id: articles.length > 0 ? Math.max(...articles.map(a => a.id)) + 1 : 1,
    title,
    category: category || 'General',
    content
  };
  
  articles.push(newArticle);
  res.status(201).json(newArticle);
});

app.put('/api/articles/:id', (req, res) => {
  const id = parseInt(req.params.id);
  const index = articles.findIndex(a => a.id === id);
  
  if (index === -1) {
    return res.status(404).json({ error: 'Artículo no encontrado' });
  }
  
  const { title, category, content } = req.body;
  
  articles[index] = {
    ...articles[index],
    title: title || articles[index].title,
    category: category || articles[index].category,
    content: content || articles[index].content
  };
  
  res.json(articles[index]);
});

app.delete('/api/articles/:id', (req, res) => {
  const id = parseInt(req.params.id);
  const index = articles.findIndex(a => a.id === id);
  
  if (index === -1) {
    return res.status(404).json({ error: 'Artículo no encontrado' });
  }
  
  articles.splice(index, 1);
  res.json({ message: 'Artículo eliminado' });
});

app.listen(PORT, () => {
  console.log(`Backend corriendo en http://localhost:${PORT}`);
});