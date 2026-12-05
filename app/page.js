'use client';
import { useEffect, useState } from 'react';

export default function Preview() {
  const [config, setConfig] = useState(null);
  const [posts, setPosts] = useState([]);

  useEffect(() => {
    // Puxa a config e os posts
    fetch('/api/data?type=config').then(r => r.json()).then(d => { if(d.success) setConfig(d.data); });
    fetch('/api/data?type=posts').then(r => r.json()).then(d => { if(d.success) setPosts(d.data); });
  }, []);

  if (!config) return <div style={{ color: 'white', textAlign: 'center', marginTop: '20vh', fontWeight: 'bold' }}>Carregando...</div>;

  return (
    <div style={{ fontFamily: 'Roboto, sans-serif', minHeight: '100vh', display: 'flex', flexDirection: 'column' }}>
      
      <header style={{ background: 'white', height: '50px', display: 'flex', alignItems: 'center', justifyContent: 'center', borderBottom: '1px solid #e1e1e1', position: 'sticky', top: 0, zIndex: 10 }}>
        <div style={{ width: '400px', background: '#f4f4f5', borderRadius: '20px', padding: '8px 16px', color: '#999' }}>Search</div>
      </header>

      <div style={{ display: 'flex', maxWidth: '1000px', margin: '20px auto', gap: '24px', padding: '0 16px', width: '100%' }}>
        
        <div style={{ flex: 1, maxWidth: '600px' }}>
          {posts.length === 0 && <p style={{ color: 'white', textAlign: 'center', marginTop: '50px', fontWeight: 'bold' }}>Nenhuma postagem ainda.</p>}
          
          {posts.map(post => (
            <div key={post.id} style={{ background: 'white', padding: '16px', borderRadius: '12px', marginBottom: '16px', boxShadow: '0 1px 2px rgba(0,0,0,0.1)' }}>
              {post.image && <img src={post.image} style={{ width: '100%', borderRadius: '8px', marginBottom: '8px' }} />}
              <p style={{ margin: 0, fontSize: '15px' }} dangerouslySetInnerHTML={{__html: post.text}}></p>
              <div style={{ textAlign: 'right', color: '#a0a0a0', fontSize: '12px', marginTop: '8px' }}>{post.views} views</div>
            </div>
          ))}
        </div>

        <div style={{ width: '340px', background: 'white', borderRadius: '12px', padding: '24px', height: 'fit-content' }}>
          <img src={config.photo} style={{ width: '64px', height: '64px', borderRadius: '50%' }} />
          <h2 style={{ margin: '8px 0 2px', fontSize: '18px' }}>{config.title}</h2>
          <a href="#" style={{ color: '#2481cc', textDecoration: 'none', fontSize: '14px' }}>@ninfetinhasclub</a>
          
          <div style={{ display: 'flex', justifyContent: 'space-between', margin: '20px 0', borderBottom: '1px solid #eee', paddingBottom: '16px' }}>
            <div><strong>{config.members.toLocaleString('pt-BR').replace(/,/g, ' ')}</strong><br/><span style={{ fontSize: '12px', color: '#707579' }}>Subscribers</span></div>
            <div><strong>236K</strong><br/><span style={{ fontSize: '12px', color: '#707579' }}>Photos</span></div>
            <div><strong>68</strong><br/><span style={{ fontSize: '12px', color: '#707579' }}>Videos</span></div>
          </div>

          <p style={{ fontSize: '14px' }}>O melhor canal de conteúdo adulto do Brasil! 🍑🔥</p>

          <a href={config.telegramLink} style={{ display: 'block', background: '#2481cc', color: 'white', textAlign: 'center', padding: '12px', borderRadius: '8px', textDecoration: 'none', marginTop: '20px', fontWeight: 500 }}>DOWNLOAD TELEGRAM</a>
        </div>

      </div>
    </div>
  );
}