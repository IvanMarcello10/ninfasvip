'use client';
import { useRouter } from 'next/navigation';

export default function Checkout() {
  const router = useRouter();

  // ⚠️ AQUI VOCÊ COLOCA O SEU LINK DE PAGAMENTO REAL ⚠️
  const linkPagamento = "https://seu-link-de-pagamento.com";

  return (
    <div style={{
      minHeight: '100vh',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      backgroundImage: 'url(https://i.imgur.com/TLTK94B.png)',
      backgroundSize: 'cover',
      backgroundPosition: 'center',
      padding: '20px'
    }}>
      <div style={{
        background: 'white',
        borderRadius: '16px',
        padding: '40px 30px',
        maxWidth: '400px',
        width: '100%',
        textAlign: 'center',
        boxShadow: '0 10px 30px rgba(0,0,0,0.2)'
      }}>
        
        <h1 style={{ fontSize: '24px', marginBottom: '10px', color: '#333' }}>
          🎁 Oferta Especial
        </h1>
        <p style={{ color: '#666', fontSize: '14px', marginBottom: '20px' }}>
          Libere o acesso total ao grupo VIP com desconto exclusivo!
        </p>

        <div style={{
          background: '#f4f4f5',
          padding: '20px',
          borderRadius: '12px',
          marginBottom: '25px'
        }}>
          <span style={{ textDecoration: 'line-through', color: '#999', fontSize: '16px' }}>
            De R$ 12,99
          </span>
          <h2 style={{ color: '#2aabee', fontSize: '48px', margin: '5px 0' }}>
            R$ 6,50
          </h2>
          <p style={{ fontSize: '12px', color: '#16a34a', fontWeight: 'bold' }}>
            Pagamento único • Acesso imediato
          </p>
        </div>

        <a 
          href={linkPagamento}
          target="_blank"
          style={{
            display: 'block',
            width: '100%',
            padding: '15px',
            background: '#2aabee',
            color: 'white',
            borderRadius: '8px',
            textDecoration: 'none',
            fontSize: '18px',
            fontWeight: 'bold',
            marginBottom: '15px'
          }}
        >
          PAGAR E ENTRAR
        </a>

        <button 
          onClick={() => router.push('/')}
          style={{
            background: 'none',
            border: 'none',
            color: '#999',
            cursor: 'pointer',
            textDecoration: 'underline',
            fontSize: '14px'
          }}
        >
          Voltar
        </button>

        <p style={{ fontSize: '11px', color: '#999', marginTop: '20px' }}>
          Pagamento 100% seguro • Satisfação garantida
        </p>
      </div>
    </div>
  );
}
