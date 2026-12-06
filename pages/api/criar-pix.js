export default async function handler(req, res) {
  if (req.method !== 'POST') {
    return res.status(405).json({ error: 'Método não permitido' });
  }

  try {
    const { valor, nome_cliente } = req.body;

    // ⚠️ SUA CHAVE AQUI
    const VULCANO_KEY = 'vk_live_eIUOX9_lJGBGrKaEkC9D1qF6JO3agLeE'; 
    const BASE_URL = 'https://api.vulcanopayments.com/v1';

    // A VulcanoPay exige o valor em CENTAVOS (Ex: R$ 6,50 = 650)
    const valorEmCentavos = Math.round(parseFloat(valor) * 100);

    const response = await fetch(`${BASE_URL}/charges`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${VULCANO_KEY}`
      },
      body: JSON.stringify({
        amount: valorEmCentavos,
        description: 'Acesso VIP - Ninfetinhas Club',
        customer: {
          name: nome_cliente || 'Cliente'
        },
        metadata: {
          produto: 'acesso_vip'
        }
      })
    });

    const data = await response.json();

    if (!response.ok) {
      console.error('Erro VulcanoPay:', data);
      return res.status(response.status).json({
        success: false,
        error: data.error?.message || 'Erro na VulcanoPay'
      });
    }

    // Retorna no mesmo formato que o seu checkout.html espera
    return res.status(200).json({
      success: true,
      paymentId: data.id, 
      pixCode: data.pix.copy_paste, 
      qrCode: data.pix.qr_code 
    });

  } catch (error) {
    console.error('Erro interno:', error);
    return res.status(500).json({
      success: false,
      error: 'Erro ao conectar com a VulcanoPay: ' + error.message
    });
  }
}
