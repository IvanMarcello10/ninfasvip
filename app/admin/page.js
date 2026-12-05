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

  useEffect(() => {
    if (loggedIn) {
      fetch('/api/data?type=config').then(r => r.json()).then(d => { if(d.success) setConfig(d.data); });
      fetch('/api/data?type=posts').then(r => r.json()).then(d => { if(d.success) setPosts(d.data); });
    }
  }, [loggedIn]);

  const handleLogin = async (e) => {
    e.preventDefault();
    // Como estamos local, a senha está fixa no código para testar
    // Na Vercel ela vai puxar do ADMIN_PASS
    if (user === 'admin' && pass === '123456') {
      setLoggedIn(true);
    } else {
      alert('Senha errada! (Use admin / 123456)');
    }
  };

  const saveConfig = async (updates) => {
    const newConf = { ...config, ...updates };
    setConfig(newConf);
    await fetch('/api/data?type=config', { method: 'POST', body: JSON.stringify(newConf) });
  };

  const handleCreatePost = async (e) => {
    e.preventDefault();
    if (!newPostText) return alert("Digite o texto do post");
    
    const newPost = {
      id: Date.now(),
      text: newPostText.replace(/\n/g, '<br/>'),
      image: newPostImage,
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

  if (!loggedIn) {
    return (
      <div style={{ minHeight: '100vh', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
        <form onSubmit={handleLogin} style={{ background: 'white', padding: '30px', borderRadius: '12px', display: 'flex', flexDirection: 'column', width: '300px', gap: '15px', boxShadow: '0 4px 20px rgba(0,0,0,0.2)' }}>
          <h2 style={{ textAlign: 'center', margin: 0 }}>Painel Admin</h2>
          <input placeholder="Usuário (admin)" onChange={e => setUser(e.target.value)} style={{ padding: '10px', border: '1px solid #ccc', borderRadius: '6px' }} />
          <input type="password" placeholder="Senha (123456)" onChange={e => setPass(e.target.value)} style={{ padding: '10px', border: '1px solid #ccc', borderRadius: '6px' }} />
          <button type="submit" style={{ padding: '12px', background: '#2aabee', color: 'white', border: 'none', borderRadius: '6px', fontWeight: 'bold', cursor: 'pointer' }}>Entrar</button>
        </form>
      </div>
    );
  }

  return (
    <div style={{ padding: '40px', maxWidth: '800px', margin: '0 auto', background: 'white', minHeight: '100vh' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '30px' }}>
        <h1 style={{ margin: 0 }}>Dashboard - Ninfetinhas CLUB</h1>
        <a href="/" target="_blank" style={{ background: '#eee', padding: '10px 15px', borderRadius: '6px', color: '#333', textDecoration: 'none', fontWeight: 'bold' }}>Ver Site</a>
      </div>

      <h3 style={{ borderBottom: '2px solid #eee', paddingBottom: '10px' }}>1. Configurar Números e Link</h3>
      <div style={{ display: 'flex', gap: '15px', marginBottom: '20px', flexWrap: 'wrap' }}>
        <div style={{ flex: 1, minWidth: '200px' }}>
          <label style={{ fontSize: '12px', fontWeight: 'bold', color: '#666' }}>Membros</label>
          <input type="number" value={config?.members || 0} onChange={e => saveConfig({members: Number(e.target.value)})} style={{ width: '100%', padding: '10px', marginTop: '5px' }} />
        </div>
        <div style={{ flex: 1, minWidth: '200px' }}>
          <label style={{ fontSize: '12px', fontWeight: 'bold', color: '#666' }}>Online</label>
          <input type="number" value={config?.online || 0} onChange={e => saveConfig({online: Number(e.target.value)})} style={{ width: '100%', padding: '10px', marginTop: '5px' }} />
        </div>
        <div style={{ flex: 1, minWidth: '200px' }}>
          <label style={{ fontSize: '12px', fontWeight: 'bold', color: '#666' }}>Link do Telegram</label>
          <input type="text" value={config?.telegramLink || ''} onChange={e => saveConfig({telegramLink: e.target.value})} style={{ width: '100%', padding: '10px', marginTop: '5px' }} />
        </div>
      </div>

      <h3 style={{ borderBottom: '2px solid #eee', paddingBottom: '10px', marginTop: '30px' }}>2. Criar Nova Postagem</h3>
      <form onSubmit={handleCreatePost} style={{ display: 'flex', flexDirection: 'column', gap: '10px', marginBottom: '30px' }}>
        <textarea placeholder="Texto do post (aceita quebra de linhas)" value={newPostText} onChange={e => setNewPostText(e.target.value)} style={{ padding: '10px', minHeight: '80px', fontFamily: 'inherit' }} />
        <input placeholder="URL da imagem (opcional)" value={newPostImage} onChange={e => setNewPostImage(e.target.value)} style={{ padding: '10px' }} />
        <button type="submit" style={{ padding: '12px', background: '#2aabee', color: 'white', border: 'none', borderRadius: '6px', fontWeight: 'bold', cursor: 'pointer' }}>Postar no Grupo</button>
      </form>

      <h3 style={{ borderBottom: '2px solid #eee', paddingBottom: '10px' }}>Postagens Existentes</h3>
      {posts.length === 0 && <p style={{ color: '#999' }}>Nenhum post criado ainda.</p>}
      {posts.map(post => (
        <div key={post.id} style={{ border: '1px solid #ddd', padding: '15px', marginBottom: '10px', borderRadius: '8px', display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', gap: '15px' }}>
          <div style={{ flex: 1 }}>
            <div style={{ fontSize: '14px' }} dangerouslySetInnerHTML={{__html: post.text}}></div>
            {post.image && <img src={post.image} style={{ height: '50px', marginTop: '10px', borderRadius: '4px' }} />}
          </div>
          <button onClick={() => handleDeletePost(post.id)} style={{ background: '#ff4d4d', color: 'white', border: 'none', padding: '8px', borderRadius: '6px', cursor: 'pointer', fontWeight: 'bold' }}>Apagar</button>
        </div>
      ))}
    </div>
  );
}