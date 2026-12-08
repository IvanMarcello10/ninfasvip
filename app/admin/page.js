'use client';
import { useState, useEffect } from 'react';
import Link from 'next/link';

export default function Admin() {
  const [loggedIn, setLoggedIn] = useState(false);
  const [user, setUser] = useState('');
  const [pass, setPass] = useState('');
  
  const [config, setConfig] = useState({
    title: '',
    members: 0,
    online: 0,
    photo: '',
    telegramLink: '',
    username: '',
    photosCount: '',
    description: '',
    price: '6.50',
    oldPrice: '12.99',
    checkoutImage: '',
    previewLimit: 3,
    ctaText: 'ENTRAR NO GRUPO',
    showOnline: true,
  });
  
  const [posts, setPosts] = useState([]);
  const [message, setMessage] = useState('');
  const [loading, setLoading] = useState(false);

  const [newPostText, setNewPostText] = useState('');
  const [newPostImage, setNewPostImage] = useState('');
  
  const [editingPostId, setEditingPostId] = useState(null);
  const [editText, setEditText] = useState('');
  const [editTime, setEditTime] = useState('');
  const [editViews, setEditViews] = useState('');

  useEffect(() => {
    if (loggedIn) {
      carregarDados();
    }
  }, [loggedIn]);

  const carregarDados = async () => {
    setLoading(true);
    try {
      const resConf = await fetch('/api/data?type=config');
      const dataConf = await resConf.json();
      if (dataConf.success && dataConf.data) {
        setConfig(prev => ({ ...prev, ...dataConf.data }));
      }

      const resPosts = await fetch('/api/data?type=posts');
      const dataPosts = await resPosts.json();
      if (dataPosts.success && dataPosts.data) {
        setPosts(dataPosts.data);
      }
    } catch (e) {
      console.error("Erro ao carregar", e);
    }
    setLoading(false);
  };

  const handleLogin = (e) => {
    e.preventDefault();
    if (user === 'admin' && pass === 'admin123') {
      setLoggedIn(true);
    } else {
      alert('Usuário ou senha incorretos!');
    }
  };

  const salvarConfig = async (updates) => {
    const newConf = { ...config, ...updates };
    setConfig(newConf);
    setMessage('Salvando...');
    
    try {
      await fetch('/api/data?type=config', {
        method: 'POST',
        body: JSON.stringify(newConf)
      });
      setMessage('Configurações salvas!');
      setTimeout(() => setMessage(''), 2000);
    } catch (e) {
      setMessage('Erro ao salvar.');
    }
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
    
    await fetch('/api/data?type=posts', {
      method: 'POST',
      body: JSON.stringify(updatedPosts)
    });
    alert('Postado com sucesso!');
  };

  const handleDeletePost = async (id) => {
    if (!confirm('Apagar este post?')) return;
    const updatedPosts = posts.filter(p => p.id !== id);
    setPosts(updatedPosts);
    await fetch('/api/data?type=posts', {
      method: 'POST',
      body: JSON.stringify(updatedPosts)
    });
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
    await fetch('/api/data?type=posts', {
      method: 'POST',
      body: JSON.stringify(updatedPosts)
    });
    alert('Post atualizado!');
  };

  if (!loggedIn) {
    return (
      <div style={{ minHeight: '100vh', display: 'flex', alignItems: 'center', justifyContent: 'center', background: '#f0f2f5' }}>
        <form onSubmit={handleLogin} style={{ background: 'white', padding: '40px', borderRadius: '16px', display: 'flex', flexDirection: 'column', width: '350px', gap: '20px', boxShadow: '0 10px 25px rgba(0,0,0,0.1)' }}>
          <h2 style={{ textAlign: 'center', margin: 0, color: '#1a1a1a' }}>Painel Admin 🔐</h2>
          <p style={{ textAlign: 'center', color: '#666', fontSize: '14px', margin: 0 }}>Faça login para gerenciar o site.</p>
          <input placeholder="Usuário (admin)" onChange={e => setUser(e.target.value)} style={{ padding: '12px', border: '1px solid #ddd', borderRadius: '8px', outline: 'none' }} />
          <input type="password" placeholder="Senha (admin123)" onChange={e => setPass(e.target.value)} style={{ padding: '12px', border: '1px solid #ddd', borderRadius: '8px', outline: 'none' }} />
          <button type="submit" style={{ padding: '14px', background: '#2aabee', color: 'white', border: 'none', borderRadius: '8px', fontWeight: 'bold', cursor: 'pointer', fontSize: '16px' }}>Entrar</button>
        </form>
      </div>
    );
  }

  return (
    <div style={{ padding: '40px 20px', maxWidth: '1100px', margin: '0 auto', background: '#f8f9fa', minHeight: '100vh', color: '#333', fontFamily: 'sans-serif' }}>
      
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '40px', background: 'white', padding: '20px 30px', borderRadius: '16px', boxShadow: '0 2px 10px rgba(0,0,0,0.05)' }}>
        <div>
          <h1 style={{ margin: 0, fontSize: '24px' }}>Dashboard Admin</h1>
          {message && <span style={{ color: 'green', fontSize: '14px', fontWeight: 'bold' }}>{message}</span>}
        </div>
        <div style={{ display: 'flex', gap: '10px' }}>
          <Link href="/" target="_blank" style={{ background: '#e9ecef', padding: '10px 20px', borderRadius: '8px', color: '#333', textDecoration: 'none', fontWeight: 'bold' }}>Ver Site ↗</Link>
          <button onClick={() => setLoggedIn(false)} style={{ background: '#ef4444', color: 'white', border: 'none', padding: '10px 20px', borderRadius: '8px', fontWeight: 'bold', cursor: 'pointer' }}>Sair</button>
        </div>
      </div>

      <div style={{ background: 'white', padding: '30px', borderRadius: '16px', boxShadow: '0 2px 10px rgba(0,0,0,0.05)', marginBottom: '30px' }}>
        <h3 style={{ margin: '0 0 20px 0', borderBottom: '2px solid #f0f0f0', paddingBottom: '10px' }}>⚙️ Configurações do Canal e do Site</h3>
        
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: '20px' }}>
          <div>
            <label style={{ fontSize: '13px', fontWeight: 'bold', color: '#555' }}>Título do Canal</label>
            <input type="text" value={config.title || ''} onChange={e => salvarConfig({title: e.target.value})} style={{ width: '100%', padding: '12px', marginTop: '5px', border: '1px solid #ddd', borderRadius: '8px' }} />
          </div>
          <div>
            <label style={{ fontSize: '13px', fontWeight: 'bold', color: '#555' }}>Username</label>
            <input type="text" value={config.username || ''} onChange={e => salvarConfig({username: e.target.value})} style={{ width: '100%', padding: '12px', marginTop: '5px', border: '1px solid #ddd', borderRadius: '8px' }} placeholder="@aliceervs_" />
          </div>
          <div>
            <label style={{ fontSize: '13px', fontWeight: 'bold', color: '#555' }}>URL da Foto de Perfil</label>
            <input type="text" value={config.photo || ''} onChange={e => salvarConfig({photo: e.target.value})} style={{ width: '100%', padding: '12px', marginTop: '5px', border: '1px solid #ddd', borderRadius: '8px' }} placeholder="https://i.imgur.com/..." />
          </div>

          <div>
            <label style={{ fontSize: '13px', fontWeight: 'bold', color: '#555' }}>Membros</label>
            <input type="number" value={config.members || 0} onChange={e => salvarConfig({members: Number(e.target.value)})} style={{ width: '100%', padding: '12px', marginTop: '5px', border: '1px solid #ddd', borderRadius: '8px' }} />
          </div>
          <div>
            <label style={{ fontSize: '13px', fontWeight: 'bold', color: '#555' }}>Online</label>
            <input type="number" value={config.online || 0} onChange={e => salvarConfig({online: Number(e.target.value)})} style={{ width: '100%', padding: '12px', marginTop: '5px', border: '1px solid #ddd', borderRadius: '8px' }} />
          </div>
          <div>
            <label style={{ fontSize: '13px', fontWeight: 'bold', color: '#555' }}>Contagem de Fotos</label>
            <input type="text" value={config.photosCount || ''} onChange={e => salvarConfig({photosCount: e.target.value})} style={{ width: '100%', padding: '12px', marginTop: '5px', border: '1px solid #ddd', borderRadius: '8px' }} placeholder="Ex: 3, 236K" />
          </div>

          <div>
            <label style={{ fontSize: '13px', fontWeight: 'bold', color: '#555' }}>Preço Atual (Checkout)</label>
            <input type="text" value={config.price || ''} onChange={e => salvarConfig({price: e.target.value})} style={{ width: '100%', padding: '12px', marginTop: '5px', border: '1px solid #ddd', borderRadius: '8px' }} placeholder="6.50" />
          </div>
          <div>
            <label style={{ fontSize: '13px', fontWeight: 'bold', color: '#555' }}>Preço Antigo (Riscado)</label>
            <input type="text" value={config.oldPrice || ''} onChange={e => salvarConfig({oldPrice: e.target.value})} style={{ width: '100%', padding: '12px', marginTop: '5px', border: '1px solid #ddd', borderRadius: '8px' }} placeholder="12.99" />
          </div>
          <div>
            <label style={{ fontSize: '13px', fontWeight: 'bold', color: '#555' }}>Texto do Botão (Checkout)</label>
            <input type="text" value={config.ctaText || ''} onChange={e => salvarConfig({ctaText: e.target.value})} style={{ width: '100%', padding: '12px', marginTop: '5px', border: '1px solid #ddd', borderRadius: '8px' }} />
          </div>
          
          <div style={{ gridColumn: 'span 2' }}>
            <label style={{ fontSize: '13px', fontWeight: 'bold', color: '#555' }}>URL da Imagem Lateral (Checkout)</label>
            <input type="text" value={config.checkoutImage || ''} onChange={e => salvarConfig({checkoutImage: e.target.value})} style={{ width: '100%', padding: '12px', marginTop: '5px', border: '1px solid #ddd', borderRadius: '8px' }} placeholder="https://i.imgur.com/..." />
          </div>
          <div>
            <label style={{ fontSize: '13px', fontWeight: 'bold', color: '#555' }}>Posts no Preview</label>
            <input type="number" value={config.previewLimit || 3} onChange={e => salvarConfig({previewLimit: Number(e.target.value)})} style={{ width: '100%', padding: '12px', marginTop: '5px', border: '1px solid #ddd', borderRadius: '8px' }} />
          </div>

          <div style={{ gridColumn: 'span 2' }}>
            <label style={{ fontSize: '13px', fontWeight: 'bold', color: '#555' }}>Descrição do Canal</label>
            <textarea value={config.description || ''} onChange={e => salvarConfig({description: e.target.value})} style={{ width: '100%', padding: '12px', marginTop: '5px', border: '1px solid #ddd', borderRadius: '8px', minHeight: '60px' }} />
          </div>
          <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginTop: '25px' }}>
            <input type="checkbox" checked={config.showOnline || false} onChange={e => salvarConfig({showOnline: e.target.checked})} style={{ width: '20px', height: '20px' }} />
            <label style={{ fontSize: '14px', fontWeight: 'bold', color: '#555' }}>Mostrar "Online" no site</label>
          </div>
        </div>
      </div>

      <div style={{ background: 'white', padding: '30px', borderRadius: '16px', boxShadow: '0 2px 10px rgba(0,0,0,0.05)', marginBottom: '30px' }}>
        <h3 style={{ margin: '0 0 20px 0', borderBottom: '2px solid #f0f0f0', paddingBottom: '10px' }}>📝 Nova Postagem</h3>
        <form onSubmit={handleCreatePost} style={{ display: 'flex', flexDirection: 'column', gap: '15px' }}>
          <textarea placeholder="Texto do post (HTML permitido)" value={newPostText} onChange={e => setNewPostText(e.target.value)} style={{ padding: '15px', minHeight: '100px', border: '1px solid #ddd', borderRadius: '8px', resize: 'vertical' }} />
          <input placeholder="URL da imagem (opcional)" value={newPostImage} onChange={e => setNewPostImage(e.target.value)} style={{ padding: '12px', border: '1px solid #ddd', borderRadius: '8px' }} />
          <button type="submit" style={{ padding: '14px', background: '#2aabee', color: 'white', border: 'none', borderRadius: '8px', fontWeight: 'bold', cursor: 'pointer', fontSize: '16px' }}>Publicar Post</button>
        </form>
      </div>

      <div style={{ background: 'white', padding: '30px', borderRadius: '16px', boxShadow: '0 2px 10px rgba(0,0,0,0.05)' }}>
        <h3 style={{ margin: '0 0 20px 0', borderBottom: '2px solid #f0f0f0', paddingBottom: '10px' }}>📚 Postagens Existentes</h3>
        
        {posts.length === 0 && <p style={{ color: '#888' }}>Nenhuma postagem ainda.</p>}

        {posts.map(post => (
          <div key={post.id} style={{ border: '1px solid #eaeaea', padding: '20px', marginBottom: '15px', borderRadius: '12px', background: '#fafafa' }}>
            {editingPostId === post.id ? (
              <div style={{ display: 'flex', flexDirection: 'column', gap: '15px' }}>
                <textarea value={editText} onChange={e => setEditText(e.target.value)} style={{ padding: '15px', minHeight: '80px', border: '1px solid #ddd', borderRadius: '8px' }} />
                <div style={{ display: 'flex', gap: '15px' }}>
                  <input placeholder="Hora (ex: 14:30)" value={editTime} onChange={e => setEditTime(e.target.value)} style={{ flex: 1, padding: '12px', border: '1px solid #ddd', borderRadius: '8px' }} />
                  <input placeholder="Views" value={editViews} onChange={e => setEditViews(e.target.value)} style={{ flex: 1, padding: '12px', border: '1px solid #ddd', borderRadius: '8px' }} />
                </div>
                <div style={{ display: 'flex', gap: '10px' }}>
                  <button onClick={saveEdit} style={{ flex: 1, padding: '12px', background: '#16a34a', color: 'white', border: 'none', borderRadius: '8px', fontWeight: 'bold', cursor: 'pointer' }}>Salvar Alterações</button>
                  <button onClick={() => setEditingPostId(null)} style={{ flex: 1, padding: '12px', background: '#e5e7eb', color: '#333', border: 'none', borderRadius: '8px', fontWeight: 'bold', cursor: 'pointer' }}>Cancelar</button>
                </div>
              </div>
            ) : (
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
                <div style={{ flex: 1 }}>
                  <div dangerouslySetInnerHTML={{__html: post.text}} style={{ marginBottom: '10px', lineHeight: '1.5' }}></div>
                  {post.image && <img src={post.image} alt="Post" style={{ maxHeight: '100px', borderRadius: '8px', marginBottom: '10px' }} />}
                  <small style={{ color: '#888', background: '#eee', padding: '4px 8px', borderRadius: '4px' }}>
                    🕒 {post.time} &nbsp;|&nbsp; 👁️ {post.views !== null ? post.views : 'Oculto'}
                  </small>
                </div>
                <div style={{ display: 'flex', gap: '8px', marginLeft: '20px' }}>
                  <button onClick={() => startEditing(post)} style={{ background: '#f59e0b', color: 'white', border: 'none', padding: '10px 15px', borderRadius: '8px', fontWeight: 'bold', cursor: 'pointer' }}>Editar</button>
                  <button onClick={() => handleDeletePost(post.id)} style={{ background: '#ef4444', color: 'white', border: 'none', padding: '10px 15px', borderRadius: '8px', fontWeight: 'bold', cursor: 'pointer' }}>Apagar</button>
                </div>
              </div>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}
