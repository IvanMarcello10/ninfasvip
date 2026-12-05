import { NextResponse } from 'next/server';

export async function POST(request) {
  const { user, pass } = await request.json();
  const SENHA_CORRETA = process.env.ADMIN_PASS || "123456";
  
  if (user === 'admin' && pass === SENHA_CORRETA) {
    return NextResponse.json({ success: true });
  }
  return NextResponse.json({ success: false }, { status: 401 });
}