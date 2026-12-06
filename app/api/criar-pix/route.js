import { NextResponse } from 'next/server';
import axios from 'axios';

export async function POST(request) {
  try {
    const { valor, nome_cliente } = await request.json();

    const CLIENT_ID = 'zpk_541f4b2f71855fb26e1201a7';
    const CLIENT_SECRET = 'zsk_87b13fb23ba5eed5d6d9f0f9e6153d20dfeac10e24a66dd6';
    const BASE_URL = 'https://zpayapi.app/api/v2';

    const response = await axios.post(`${BASE_URL}/payments`, {
      amount: parseFloat(valor),
      payerName: nome_cliente || 'Cliente',
      description: 'Acesso VIP - Ninfetinhas Club'
    }, {
      headers: {
        'Content-Type': 'application/json',
        'client-id': CLIENT_ID,
        'client-secret': CLIENT_SECRET
      }
    });

    const data = response.data;

    return NextResponse.json({
      success: true,
      paymentId: data.paymentId || data.id,
      pixCode: data.copyPaste,
      qrCode: data.qrCodeBase64 || `https://api.qrserver.com/v1/create-qr-code/?size=300x300&data=${encodeURIComponent(data.copyPaste)}`
    });

  } catch (error) {
    console.error('Erro ZPay:', error.response?.data || error.message);
    return NextResponse.json({
      success: false,
      error: 'Erro ao gerar Pix. Tente novamente.'
    }, { status: 400 });
  }
}
