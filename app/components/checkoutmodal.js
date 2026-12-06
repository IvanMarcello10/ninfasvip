'use client';
import { useState, useEffect } from 'react';

export default function CheckoutModal({ isOpen, onClose, telegramLink }) {
  const [step, setStep] = useState(1); // 1 = Oferta, 2 = Pagamento, 3 = Sucesso
  const [loading, setLoading] = useState(false);
  const [pixData, setPixData] = useState(null);
  const [paymentId, setPaymentId] = useState(null);

  useEffect(() => {
    if (!paymentId || step !== 2) return;

    // Verifica o pagamento a cada 3 segundos
    const interval = setInterval(async () => {
      try {
        const res = await fetch(`/api/verificar-pix?id=${paymentId}`);
        const data = await res.json();
        
        if (data.success && data.isPaid) {
          clearInterval(interval);
          setStep(3); // Tela de sucesso
          setTimeout(() => {
            window.location.href = telegramLink; // Redireciona pro grupo
          }, 2500);
        }
      } catch (e) {
        console.log('Aguardando pagamento...');
      }
    }, 3000);

    return () => clearInterval(interval);
  }, [paymentId, step, telegramLink]);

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
        alert('Erro ao gerar o Pix: ' + data.error);
      }
    } catch (e) {
      alert('Erro de conexão. Tente novamente.');
    } finally {
      setLoading(false);
    }
  };

  if (!isOpen) return null;

  return (
    <div style={{ position: 'fixed', inset: 0, background: 'rgba(0,0,0,0.8)', zIndex: 9999, display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '20px' }}>
      <div style={{ background: 'white', borderRadius: '16px', maxWidth: '400px', width: '100%', padding: '30px 20px', position: 'relative', textAlign: 'center', boxShadow: '0 10px 30px rgba(0,0,0,0.3)' }}>
        
        {step !== 3 && <button onClick={onClose} style={{ position: 'absolute', top: 15, right: 15, border: 'none', background: '#f0f0f0', borderRadius: '50%', width: '30px', height: '30px', cursor: 'pointer', fontSize: '16px' }}>✕</button>}

        {/* TELA 1: OFERTA */}
        {step === 1 && (
          <>
            <h2 style={{ color: '#2aabee', marginBottom: '10px' }}>🔥 Oferta Especial</h2>
            <p style={{ color: '#666', fontSize: '14px' }}>Leve o acesso VIP ao grupo com desconto:</p>
            
            <div style={{ background: '#f4f4f5', padding: '20px', borderRadius: '12px', margin: '20px 0' }}>
              <span style={{ textDecoration: 'line-through', color: '#999', fontSize: '16px' }}>R$ 12,99</span>
              <h1 style={{ color: '#2aabee', fontSize: '42px', margin: '5px 0' }}>R$ 6,50</h1>
              <p style={{ fontSize: '12px', color: '#16a34a', fontWeight: 'bold' }}>Pagamento único • Acesso imediato</p>
            </div>

            <button onClick={handleGeneratePix} disabled={loading} style={{ width: '100%', padding: '15px', background: '#2aabee', color: 'white', border: 'none', borderRadius: '8px', fontSize: '18px', fontWeight: 'bold', cursor: 'pointer' }}>
              {loading ? 'Gerando Pix...' : 'GERAR PIX'}
            </button>
          </>
        )}

        {/* TELA 2: PAGAMENTO PIX */}
        {step === 2 && pixData && (
          <>
            <h2 style={{ marginBottom: '5px' }}>Pague com Pix</h2>
            <p style={{ fontSize: '13px', color: '#666', marginBottom: '15px' }}>Escaneie o QR Code ou copie o código</p>
            
            <img src={pixData.qrCode} alt="QR Code Pix" style={{ width: '220px', height: '220px', margin: '0 auto 15px auto', display: 'block', border: '1px solid #eee', borderRadius: '8px' }} />
            
            <div style={{ background: '#f4f4f5', padding: '10px', borderRadius: '8px', fontSize: '11px', wordBreak: 'break-all', marginBottom: '15px', maxHeight: '60px', overflow: 'hidden' }}>
              {pixData.pixCode}
            </div>
            
            <button onClick={() => { navigator.clipboard.writeText(pixData.pixCode); alert('Código copiado!'); }} style={{ width: '100%', padding: '12px', background: '#16a34a', color: 'white', border: 'none', borderRadius: '8px', fontWeight: 'bold', cursor: 'pointer', marginBottom: '15px' }}>
              📋 COPIAR CÓDIGO PIX
            </button>
            
            <p style={{ fontSize: '13px', color: '#f59e0b', fontWeight: 'bold' }}>⏳ Aguardando confirmação...</p>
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
