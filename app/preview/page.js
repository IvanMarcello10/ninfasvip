'use client';
import { useEffect, useState } from 'react';

export default function Preview() {
  const [config, setConfig] = useState(null);
  const [posts, setPosts] = useState([]);

  useEffect(() => {
    fetch('/api/data?type=config').then(r => r.json()).then(d => { if(d.success) setConfig(d.data); });
    fetch('/api/data?type=posts').then(r => r.json()).then(d => { if(d.success) setPosts(d.data); });
  }, []);

  if (!config) return <div style={{ color: 'white', textAlign: 'center', marginTop: '20vh' }}>Carregando...</div>;

  // Lógica para contar quantas fotos tem nos posts
  const photosCount = posts.filter(p => p.image).length;
  // Se no config tiver um valor definido, usa ele, senão usa a contagem de fotos
  const displayPhotos = config.photosCount || (photosCount + 'K'); 

  // Lógica do Bloqueio (Mostra apenas as 3 primeiras, o resto fica escondido)
  const visiblePosts = posts.slice(0, 3);
  const hasMore = posts.length > 3;

  return (
    <div style={{ fontFamily: 'Roboto, sans-serif', minHeight: '100vh', display: 'flex', flexDirection: 'column' }}>
      <header style={{ background: 'white', height: '50px', display: 'flex', alignItems: 'center', justifyContent: 'center', borderBottom: '1px solid #e1e1e1', position: 'sticky', top: 0, zIndex: 10 }}>
        <div style={{ width: '400px', background: '#f4f4f5', borderRadius: '20px', padding: '8px 16px', color: '#999' }}>Search</div>
      </header>

      <div style={{ display: 'flex', maxWidth: '1000px', margin: '20px auto', gap: '24px', padding: '0 16px', width: '100%' }}>
        
        {/* FEED DE MENSAGENS */}
        <div style={{ flex: 1, maxWidth: '600px', position: 'relative' }}>
          {visiblePosts.map(post => (
            <div key={post.id} style={{ background: 'white', padding: '16px', borderRadius: '12px', marginBottom: '16px', boxShadow: '0 1px 2px rgba(0,0,0,0.1)' }}>
              {post.image && <img src={post.image} style={{ width: '100%', borderRadius: '8px', marginBottom: '8px' }} />}
              <p style={{ margin: 0, fontSize: '15px' }} dangerouslySetInnerHTML={{__html: post.text}}></p>
              
              <div style={{ display: 'flex', justifyContent: 'flex-end', color: '#a0a0a0', fontSize: '12px', marginTop: '8px', gap: '10px' }}>
                {post.views && <span>{post.views} views</span>}
                <span>{post.time}</span>
              </div>
            </div>
          ))}

          {/* CADEADO DE BLOQUEIO */}
          {hasMore && (
            <div style={{ position: 'relative', marginTop: '-100px', height: '250px', background: 'linear-gradient(to bottom, rgba(255,255,255,0), rgba(255,255,255,1) 70%)', display: 'flex', alignItems: 'flex-end', justifyContent: 'center', paddingBottom: '20px' }}>
               <div style={{ background: 'white', padding: '20px', borderRadius: '12px', boxShadow: '0 4px 20px rgba(0,0,0,0.1)', textAlign: 'center', width: '100%', maxWidth: '300px', border: '1px solid #e1e1e1' }}>
                  <div style={{ fontSize: '30px', marginBottom: '10px' }}>🔒</div>
                  <h3 style={{ margin: '0 0 10px', fontSize: '16px' }}>Conteúdo Bloqueado</h3>
                  <p style={{ fontSize: '13px', color: '#666', marginBottom: '15px' }}>Entre no canal para ver todas as {posts.length} mensagens.</p>
                  <a href={config.telegramLink} style={{ display: 'block', background: '#2481cc', color: 'white', padding: '10px', borderRadius: '8px', textDecoration: 'none', fontWeight: 'bold' }}>Entrar no Grupo</a>
               </div>
            </div>
          )}
        </div>

        {/* CARD LATERAL */}
        <div style={{ width: '340px', background: 'white', borderRadius: '12px', padding: '24px', height: 'fit-content' }}>
          <img src={config.photo} style={{ width: '64px', height: '64px', borderRadius: '50%' }} />
          <h2 style={{ margin: '8px 0 2px', fontSize: '18px' }}>{config.title}</h2>
          <a href="#" style={{ color: '#2481cc', textDecoration: 'none', fontSize: '14px' }}>@{config.username}</a>
          
          <div style={{ display: 'flex', justifyContent: 'space-between', margin: '20px 0', borderBottom: '1px solid #eee', paddingBottom: '16px' }}>
            <div>
              <strong>{config.members.toLocaleString('pt-BR').replace(/,/g, ' ')}</strong><br/>
              <span style={{ fontSize: '12px', color: '#707579' }}>Subscribers</span>
            </div>
            <div>
              <strong>{displayPhotos}</strong><br/>
              <span style={{ fontSize: '12px', color: '#707579' }}>Photos</span>
            </div>
          </div>

          <p style={{ fontSize: '14px' }}>{config.description || 'O melhor canal de conteúdo adulto do Brasil! 🍑🔥'}</p>

          <a href={config.telegramLink} style={{ display: 'block', background: '#2481cc', color: 'white', textAlign: 'center', padding: '12px', borderRadius: '8px', textDecoration: 'none', marginTop: '20px', fontWeight: 500 }}>DOWNLOAD TELEGRAM</a>
        </div>

      </div>
    </div>
  );
}
