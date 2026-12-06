export default async function handler(req, res) {
  if (req.method !== 'POST') {
    return res.status(405).json({ error: 'Método não permitido' });
  }

  try {
    const { valor, nome_cliente } = req.body;

    const CLIENT_ID = 'zpk_541f4b2f71855fb26e1201a7';
    const CLIENT_SECRET = 'zsk_87b13fb23ba5eed5d6d9f0f9e6153d20dfeac10e24a66dd6';
    const BASE_URL = 'https://zpaysolution.com/api/v1';

    const response = await fetch(`${BASE_URL}/payments`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'client-id': CLIENT_ID,
        'client-secret': CLIENT_SECRET
      },
      body: JSON.stringify({
        amount: parseFloat(valor),
        payerName: nome_cliente || 'Cliente',
        description: 'Acesso VIP - Ninfetinhas Club'
      })
    });

    const data = await response.json();

    if (!response.ok) {
      return res.status(response.status).json({
        success: false,
        error: data.error || 'Erro na ZPay'
      });
    }

    return res.status(200).json({
      success: true,
      paymentId: data.paymentId,
      pixCode: data.copyPaste,
      qrCode: data.qrCodeBase64
    });

  } catch (error) {
    return res.status(500).json({
      success: false,
      error: 'Erro ao conectar com a ZPay: ' + error.message
    });
  }
}
