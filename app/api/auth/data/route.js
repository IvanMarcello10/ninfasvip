import { NextResponse } from 'next/server';

const REPO = 'SEU_USUARIO/SEU_REPOSITORIO'; // ⚠️ TROQUE AQUI
const TOKEN = process.env.GITHUB_TOKEN;

// Função auxiliar para buscar o arquivo
async function getFile(file) {
  if (!TOKEN) return null;
  const res = await fetch(`https://api.github.com/repos/${REPO}/contents/${file}`, {
    headers: { Authorization: `token ${TOKEN}` },
    cache: 'no-store'
  });
  if (!res.ok) return null;
  const data = await res.json();
  return { sha: data.sha, content: JSON.parse(Buffer.from(data.content, 'base64').toString()) };
}

// Função auxiliar para salvar o arquivo
async function saveFile(file, content, sha) {
  if (!TOKEN) return false;
  const res = await fetch(`https://api.github.com/repos/${REPO}/contents/${file}`, {
    method: 'PUT',
    headers: { Authorization: `token ${TOKEN}`, 'Content-Type': 'application/json' },
    body: JSON.stringify({
      message: `Atualizacao automatica: ${file}`,
      content: Buffer.from(JSON.stringify(content, null, 2)).toString('base64'),
      sha
    })
  });
  return res.ok;
}

export async function GET(req) {
  const { searchParams } = new URL(req.url);
  const type = searchParams.get('type');
  
  if (!TOKEN) {
    // Se não tiver token, retorna erro para o front usar o padrão
    return NextResponse.json({ success: false, error: 'GitHub token nao configurado' }, { status: 500 });
  }

  const file = type === 'config' ? 'config.json' : 'posts.json';
  const data = await getFile(file);
  
  if (data) return NextResponse.json({ success: true, data: data.content });
  return NextResponse.json({ success: false, error: 'Arquivo nao encontrado' }, { status: 404 });
}

export async function POST(req) {
  const { searchParams } = new URL(req.url);
  const type = searchParams.get('type');
  
  if (!TOKEN) return NextResponse.json({ success: false, error: 'Sem token' }, { status: 500 });

  const file = type === 'config' ? 'config.json' : 'posts.json';
  const newData = await req.json();
  const fileData = await getFile(file);
  
  const success = await saveFile(file, newData, fileData?.sha);
  
  if (success) return NextResponse.json({ success: true });
  return NextResponse.json({ success: false, error: 'Falha ao salvar' }, { status: 500 });
}