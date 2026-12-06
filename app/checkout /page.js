'use client';
import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';

export default function Checkout() {
  const router = useRouter();
  const [step, setStep] = useState(1); // 1 = Oferta, 2 = Pagamento, 3 = Sucesso
  const [loading, setLoading] = useState(false);
  const [pixData, setPixData] = useState(null);
  const [paymentId, setPaymentId] = useState(null);

  // Verifica o pagamento a cada 3 segundos
  useEffect(() => {
    if (!paymentId || step !== 2) return;

    const interval = setInterval(async () => {
      try {
        const res = await fetch(`/api/verificar-pix?id=${paymentId}`);
        const data = await res.json();
        
        if (data.success && data.isPaid) {
          clearInterval(interval);
          setStep(3);
          setTimeout(() => {
            window.location.href = 'https://t.me/+kexjiBmcfUBmZmU5';
          }, 2500);
        }
      } catch (e) {
        console.log('Aguardando pagamento...');
      }
    }, 3000);

    return () => clearInterval(interval);
  }, [paymentId, step]);

  const handleGeneratePix = async () => {
    setLoading(true);
    try {
      const res = await fetch('/api/criar-pix', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ valor: 6.50, nome_cliente: 'Cliente' })
      });
      
      const data = await res.json();
      
      if (data.success) {
        setPixData(data);
        setPaymentId(data.paymentId);
        setStep(2);
      } else {
        alert('Erro ao gerar Pix. Tente novamente.');
      }
    } catch (e) {
      alert('Erro de conexão.');
    } finally {
      setLoading(false);
    }
  };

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
        
        {/* TELA 1: OFERTA */}
        {step === 1 && (
          <>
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

            <button 
              onClick={handleGeneratePix} 
              disabled={loading}
              style={{
                display: 'block',
                width: '100%',
                padding: '15px',
                background: loading ? '#ccc' : '#2aabee',
                color: 'white',
                borderRadius: '8px',
                border: 'none',
                fontSize: '18px',
                fontWeight: 'bold',
                cursor: loading ? 'not-allowed' : 'pointer',
                marginBottom: '15px'
              }}
            >
              {loading ? 'Gerando Pix...' : 'GERAR PIX'}
            </button>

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
          </>
        )}

        {/* TELA 2: PAGAMENTO PIX */}
        {step === 2 && pixData && (
          <>
            <h2 style={{ color: '#2aabee', marginBottom: '10px' }}>Pague com Pix</h2>
            <p style={{ fontSize: '13px', color: '#666', marginBottom: '15px' }}>
              Escaneie o QR Code ou copie o código abaixo
            </p>
            
            <img src={pixData.qrCode} alt="QR Code Pix" style={{ width: '220px', height: '220px', margin: '0 auto 15px auto', display: 'block', border: '1px solid #eee', borderRadius: '8px' }} />
            
            <div style={{ background: '#f4f4f5', padding: '10px', borderRadius: '8px', fontSize: '11px', wordBreak: 'break-all', marginBottom: '15px', maxHeight: '80px', overflowY: 'auto' }}>
              {pixData.pixCode}
            </div>
            
            <button 
              onClick={() => { navigator.clipboard.writeText(pixData.pixCode); alert('Código copiado!'); }}
              style={{ width: '100%', padding: '12px', background: '#16a34a', color: 'white', border: 'none', borderRadius: '8px', fontWeight: 'bold', cursor: 'pointer', marginBottom: '15px' }}
            >
              📋 COPIAR CÓDIGO PIX
            </button>
            
            <p style={{ fontSize: '13px', color: '#f59e0b', fontWeight: 'bold' }}>
              ⏳ Aguardando confirmação...
            </p>
          </>
        )}

        {/* TELA 3: SUCESSO */}
        {step === 3 && (
          <>
            <div style={{ fontSize: '60px', marginBottom: '10px' }}>✅</div>
            <h2 style={{ color: '#16a34a', marginBottom: '10px' }}>Pagamento Aprovado!</h2>
            <p style={{ color: '#666' }}>Redirecionando para o grupo VIP...</p>
          </>
        )}

      </div>
    </div>
  );
}
