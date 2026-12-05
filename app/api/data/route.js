import { NextResponse } from 'next/server';

// ⚠️ CONFIGURAÇÃO DO SEU REPOSITÓRIO
const REPO = 'IvanMarcello10/ninfasvip'; 
const TOKEN = process.env.GITHUB_TOKEN;

// Função auxiliar para buscar o arquivo no GitHub
async function getFile(file) {
  if (!TOKEN) return null; // Se não tiver token, nem tenta

  try {
    const res = await fetch(`https://api.github.com/repos/${REPO}/contents/${file}`, {
      headers: { 
        Authorization: `token ${TOKEN}`,
        'Accept': 'application/vnd.github.v3+json'
      },
      cache: 'no-store'
    });

    if (!res.ok) return null; // Arquivo não existe ou sem permissão

    const data = await res.json();
    return { 
      sha: data.sha, 
      content: JSON.parse(Buffer.from(data.content, 'base64').toString()) 
    };
  } catch (error) {
    console.error('Erro ao buscar arquivo:', error);
    return null;
  }
}

// Função auxiliar para salvar o arquivo no GitHub
async function saveFile(file, content, sha) {
  if (!TOKEN) return false;

  try {
    const res = await fetch(`https://api.github.com/repos/${REPO}/contents/${file}`, {
      method: 'PUT',
      headers: { 
        Authorization: `token ${TOKEN}`, 
        'Content-Type': 'application/json',
        'Accept': 'application/vnd.github.v3+json'
      },
      body: JSON.stringify({
        message: `Atualizacao automatica: ${file}`,
        content: Buffer.from(JSON.stringify(content, null, 2)).toString('base64'),
        sha: sha
      })
    });

    return res.ok;
  } catch (error) {
    console.error('Erro ao salvar arquivo:', error);
    return false;
  }
}

// GET: Retorna os dados (config ou posts)
export async function GET(req) {
  const { searchParams } = new URL(req.url);
  const type = searchParams.get('type');

  if (!TOKEN) {
    return NextResponse.json({ 
      success: false, 
      error: 'Token do GitHub não configurado na Vercel' 
    }, { status: 500 });
  }

  const file = type === 'config' ? 'config.json' : 'posts.json';
  const data = await getFile(file);

  if (data) {
    return NextResponse.json({ success: true, data: data.content });
  }
  
  return NextResponse.json({ 
    success: false, 
    error: 'Arquivo não encontrado no repositório' 
  }, { status: 404 });
}

// POST: Salva os dados (config ou posts)
export async function POST(req) {
  const { searchParams } = new URL(req.url);
  const type = searchParams.get('type');

  if (!TOKEN) {
    return NextResponse.json({ 
      success: false, 
      error: 'Token do GitHub não configurado' 
    }, { status: 500 });
  }

  try {
    const newData = await req.json();
    const file = type === 'config' ? 'config.json' : 'posts.json';
    const fileData = await getFile(file);

    if (!fileData) {
      return NextResponse.json({ 
        success: false, 
        error: 'Arquivo não existe no repositório' 
      }, { status: 404 });
    }

    const success = await saveFile(file, newData, fileData.sha);

    if (success) {
      return NextResponse.json({ success: true });
    }
    
    return NextResponse.json({ 
      success: false, 
      error: 'Falha ao salvar no GitHub' 
    }, { status: 500 });
  } catch (error) {
    return NextResponse.json({ 
      success: false, 
      error: 'Erro interno no servidor' 
    }, { status: 500 });
  }
}
