'use client';
import { useState, useEffect } from 'react';

export default function Admin() {
  const [loggedIn, setLoggedIn] = useState(false);
  const [user, setUser] = useState('');
  const [pass, setPass] = useState('');
  
  const [config, setConfig] = useState(null);
  const [posts, setPosts] = useState([]);
  
  const [newPostText, setNewPostText] = useState('');
  const [newPostImage, setNewPostImage] = useState('');
  
  // Estado para editar uma postagem existente
  const [editingPostId, setEditingPostId] = useState(null);
  const [editText, setEditText] = useState('');
  const [editTime, setEditTime] = useState('');
  const [editViews, setEditViews] = useState('');

  useEffect(() => {
    if (loggedIn) {
      fetch('/api/data?type=config').then(r => r.json()).then(d => { if(d.success) setConfig(d.data); });
      fetch('/api/data?type=posts').then(r => r.json()).then(d => { if(d.success) setPosts(d.data); });
    }
  }, [loggedIn]);

  const handleLogin = async (e) => {
    e.preventDefault();
    const res = await fetch('/api/auth', { method: 'POST', body: JSON.stringify({ user, pass }) });
    if (res.ok) setLoggedIn(true);
    else alert('Senha errada');
  };

  const saveConfig = async (updates) => {
    const newConf = { ...config, ...updates };
    setConfig(newConf);
    await fetch('/api/data?type=config', { method: 'POST', body: JSON.stringify(newConf) });
  };

  const handleCreatePost = async (e) => {
    e.preventDefault();
    const newPost = {
      id: Date.now(),
      text: newPostText.replace(/\n/g, '<br/>'),
      image: newPostImage,
      time: new Date().toLocaleTimeString('pt-BR', { hour: '2-digit', minute: '2-digit' }),
      views: Math.floor(Math.random() * 5000) + 1000,
      timestamp: Date.now()
    };
    const updatedPosts = [newPost, ...posts];
    setPosts(updatedPosts);
    setNewPostText('');
    setNewPostImage('');
    await fetch('/api/data?type=posts', { method: 'POST', body: JSON.stringify(updatedPosts) });
    alert('Postado com sucesso!');
  };

  const handleDeletePost = async (id) => {
    if (!confirm('Apagar este post?')) return;
    const updatedPosts = posts.filter(p => p.id !== id);
    setPosts(updatedPosts);
    await fetch('/api/data?type=posts', { method: 'POST', body: JSON.stringify(updatedPosts) });
  };

  const startEditing = (post) => {
    setEditingPostId(post.id);
    setEditText(post.text);
    setEditTime(post.time);
    setEditViews(post.views !== undefined ? post.views.toString() : '');
  };

  const saveEdit = async () => {
    const updatedPosts = posts.map(p => {
      if (p.id === editingPostId) {
        return { 
          ...p, 
          text: editText, 
          time: editTime, 
          views: editViews === '' ? null : parseInt(editViews) 
        };
      }
      return p;
    });
    setPosts(updatedPosts);
    setEditingPostId(null);
    await fetch('/api/data?type=posts', { method: 'POST', body: JSON.stringify(updatedPosts) });
    alert('Post atualizado!');
  };

  if (!loggedIn) {
    return (
      <div style={{ minHeight: '100vh', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
        <form onSubmit={handleLogin} style={{ background: 'white', padding: '30px', borderRadius: '12px', display: 'flex', flexDirection: 'column', width: '300px', gap: '15px' }}>
          <h2 style={{ textAlign: 'center', margin: 0 }}>Painel Admin</h2>
          <input placeholder="Usuário" onChange={e => setUser(e.target.value)} style={{ padding: '10px', border: '1px solid #ccc', borderRadius: '6px' }} />
          <input type="password" placeholder="Senha" onChange={e => setPass(e.target.value)} style={{ padding: '10px', border: '1px solid #ccc', borderRadius: '6px' }} />
          <button type="submit" style={{ padding: '12px', background: '#2aabee', color: 'white', border: 'none', borderRadius: '6px', fontWeight: 'bold' }}>Entrar</button>
        </form>
      </div>
    );
  }

  return (
    <div style={{ padding: '40px', maxWidth: '900px', margin: '0 auto', background: 'white', minHeight: '100vh', color: '#333' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '30px' }}>
        <h1 style={{ margin: 0 }}>Dashboard Admin</h1>
        <a href="/" target="_blank" style={{ background: '#eee', padding: '10px 15px', borderRadius: '6px', color: '#333', textDecoration: 'none', fontWeight: 'bold' }}>Ver Site</a>
      </div>

      <h3 style={{ borderBottom: '2px solid #eee', paddingBottom: '10px' }}>1. Configurar Canal (Card Lateral)</h3>
      <div style={{ display: 'flex', gap: '15px', marginBottom: '20px', flexWrap: 'wrap' }}>
        <div style={{ flex: 1, minWidth: '200px' }}>
          <label style={{ fontSize: '12px', fontWeight: 'bold' }}>Membros</label>
          <input type="number" value={config?.members || 0} onChange={e => saveConfig({members: Number(e.target.value)})} style={{ width: '100%', padding: '10px', marginTop: '5px' }} />
        </div>
        <div style={{ flex: 1, minWidth: '200px' }}>
          <label style={{ fontSize: '12px', fontWeight: 'bold' }}>Username</label>
          <input type="text" value={config?.username || ''} onChange={e => saveConfig({username: e.target.value})} style={{ width: '100%', padding: '10px', marginTop: '5px' }} />
        </div>
        <div style={{ flex: 1, minWidth: '200px' }}>
          <label style={{ fontSize: '12px', fontWeight: 'bold' }}>Photos (Deixe vazio p/ auto)</label>
          <input type="text" value={config?.photosCount || ''} onChange={e => saveConfig({photosCount: e.target.value})} style={{ width: '100%', padding: '10px', marginTop: '5px' }} placeholder="Ex: 236K" />
        </div>
      </div>

      <h3 style={{ borderBottom: '2px solid #eee', paddingBottom: '10px', marginTop: '30px' }}>2. Nova Postagem</h3>
      <form onSubmit={handleCreatePost} style={{ display: 'flex', flexDirection: 'column', gap: '10px', marginBottom: '30px' }}>
        <textarea placeholder="Texto do post" value={newPostText} onChange={e => setNewPostText(e.target.value)} style={{ padding: '10px', minHeight: '80px' }} />
        <input placeholder="URL da imagem (opcional)" value={newPostImage} onChange={e => setNewPostImage(e.target.value)} style={{ padding: '10px' }} />
        <button type="submit" style={{ padding: '12px', background: '#2aabee', color: 'white', border: 'none', borderRadius: '6px', fontWeight: 'bold' }}>Postar</button>
      </form>

      <h3 style={{ borderBottom: '2px solid #eee', paddingBottom: '10px' }}>Postagens Existentes</h3>
      {posts.map(post => (
        <div key={post.id} style={{ border: '1px solid #ddd', padding: '15px', marginBottom: '10px', borderRadius: '8px' }}>
          {editingPostId === post.id ? (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
              <textarea value={editText} onChange={e => setEditText(e.target.value)} style={{ padding: '10px', minHeight: '60px' }} />
              <div style={{ display: 'flex', gap: '10px' }}>
                <input placeholder="Hora (ex: 14:30)" value={editTime} onChange={e => setEditTime(e.target.value)} style={{ flex: 1, padding: '10px' }} />
                <input placeholder="Views (deixe vazio p/ remover)" value={editViews} onChange={e => setEditViews(e.target.value)} style={{ flex: 1, padding: '10px' }} />
              </div>
              <div style={{ display: 'flex', gap: '10px' }}>
                <button onClick={saveEdit} style={{ flex: 1, padding: '10px', background: '#16a34a', color: 'white', border: 'none', borderRadius: '6px' }}>Salvar</button>
                <button onClick={() => setEditingPostId(null)} style={{ flex: 1, padding: '10px', background: '#eee', border: 'none', borderRadius: '6px' }}>Cancelar</button>
              </div>
            </div>
          ) : (
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
              <div>
                <div dangerouslySetInnerHTML={{__html: post.text}}></div>
                <small style={{ color: '#999', display: 'block', marginTop: '5px' }}>Hora: {post.time} | Views: {post.views !== null ? post.views : 'Oculto'}</small>
              </div>
              <div style={{ display: 'flex', gap: '5px' }}>
                <button onClick={() => startEditing(post)} style={{ background: '#f59e0b', color: 'white', border: 'none', padding: '8px', borderRadius: '6px' }}>Editar</button>
                <button onClick={() => handleDeletePost(post.id)} style={{ background: '#ef4444', color: 'white', border: 'none', padding: '8px', borderRadius: '6px' }}>Apagar</button>
              </div>
            </div>
          )}
        </div>
      ))}
    </div>
  );
}
