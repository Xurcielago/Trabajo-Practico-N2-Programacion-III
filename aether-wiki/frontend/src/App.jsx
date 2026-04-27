import { useState, useEffect } from 'react';
import './App.css';

const API_URL = 'http://localhost:3000/api/articles';

function App() {
  const [articles, setArticles] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [formData, setFormData] = useState({ title: '', category: '', content: '' });
  const [editingId, setEditingId] = useState(null);
  const [searchTerm, setSearchTerm] = useState('');

  useEffect(() => {
    fetchArticles();
  }, []);

  const fetchArticles = async () => {
    try {
      setLoading(true);
      const response = await fetch(API_URL);
      if (!response.ok) throw new Error('Error al cargar artículos');
      const data = await response.json();
      setArticles(data);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    try {
      const url = editingId ? `${API_URL}/${editingId}` : API_URL;
      const method = editingId ? 'PUT' : 'POST';
      
      const response = await fetch(url, {
        method,
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData)
      });
      
      if (!response.ok) throw new Error('Error al guardar');
      
      setFormData({ title: '', category: '', content: '' });
      setEditingId(null);
      fetchArticles();
    } catch (err) {
      alert(err.message);
    }
  };

  const handleEdit = (article) => {
    setFormData({
      title: article.title,
      category: article.category,
      content: article.content
    });
    setEditingId(article.id);
  };

  const handleDelete = async (id) => {
    if (!confirm('¿Eliminar este artículo?')) return;
    
    try {
      const response = await fetch(`${API_URL}/${id}`, { method: 'DELETE' });
      if (!response.ok) throw new Error('Error al eliminar');
      fetchArticles();
    } catch (err) {
      alert(err.message);
    }
  };

  const filteredArticles = articles.filter(article =>
    article.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
    article.category.toLowerCase().includes(searchTerm.toLowerCase())
  );

  if (loading) return <div className="container">Cargando...</div>;
  if (error) return <div className="container error">Error: {error}</div>;

  return (
    <div className="container">
      <h1>Aether & Marrow Wiki</h1>
      
      <form onSubmit={handleSubmit} className="form">
        <input
          type="text"
          placeholder="Título"
          value={formData.title}
          onChange={(e) => setFormData({ ...formData, title: e.target.value })}
          required
        />
        <input
          type="text"
          placeholder="Categoría"
          value={formData.category}
          onChange={(e) => setFormData({ ...formData, category: e.target.value })}
        />
        <textarea
          placeholder="Contenido"
          value={formData.content}
          onChange={(e) => setFormData({ ...formData, content: e.target.value })}
          required
          rows="6"
        />
        <button type="submit">
          {editingId ? 'Actualizar' : 'Crear'} Artículo
        </button>
        {editingId && (
          <button type="button" onClick={() => {
            setEditingId(null);
            setFormData({ title: '', category: '', content: '' });
          }}>
            Cancelar
          </button>
        )}
      </form>

      <input
        type="text"
        placeholder="Buscar..."
        value={searchTerm}
        onChange={(e) => setSearchTerm(e.target.value)}
        className="search"
      />

      <div className="articles-list">
        {filteredArticles.map(article => (
          <div key={article.id} className="article-card">
            <h2>{article.title}</h2>
            <span className="category">{article.category}</span>
            <p>{article.content.substring(0, 150)}...</p>
            <div className="actions">
              <button onClick={() => handleEdit(article)}>Editar</button>
              <button onClick={() => handleDelete(article.id)} className="delete">
                Eliminar
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default App;