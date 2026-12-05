const fs = require('fs');
const path = require('path');

console.log("🚀 Iniciando a criação da estrutura do Ninfetinhas CLUB...\n");

// Lista de todos os arquivos e pastas que precisam ser criados
const estrutura = {
  // Pasta raiz de estilos e lógica
  'app': {
    'globals.css': '/* Seu CSS do Telegram vai aqui */',
    'layout.js': `export const metadata = { title: 'Ninfetinhas CLUB' };\n\nexport default function RootLayout({ children }) {\n  return (\n    <html lang="pt-BR">\n      <body>{children}</body>\n    </html>\n  );\n}`,
    'page.js': `'use client';\n// Aqui vai o código do Card Branco (Index)\nexport default function Home() {\n  return <div>Página Inicial</div>;\n}`,
    
    'admin': {
      'page.js': `'use client';\n// Aqui vai o código do Painel (Login, Números e Criar Posts)\nexport default function Admin() {\n  return <div>Painel Admin</div>;\n}`
    },
    
    'preview': {
      'page.js': `'use client';\n// Aqui vai o código do Preview estilo Telegram Web\nexport default function Preview() {\n  return <div>Preview do Canal</div>;\n}`
    },
    
    'api': {
      'auth': {
        'route.js': `import { NextResponse } from 'next/server';\n\n// Aqui vai a validação de senha\nexport async function POST(request) {\n  return NextResponse.json({ success: true });\n}`
      }
    }
  },
  
  'lib': {
    'firebase.js': `import { initializeApp } from "firebase/app";\nimport { getFirestore } from "firebase/firestore";\n\n// Cole suas chaves do Firebase aqui\nconst firebaseConfig = {\n  apiKey: "SUA_API_KEY",\n  projectId: "seu-projeto",\n};\n\nconst app = initializeApp(firebaseConfig);\nexport const db = getFirestore(app);`
  },
  
  'public': {
    'imgs': {},
    'video': {}
  }
};

// Função recursiva que cria as pastas e arquivos
function criarEstrutura(basePath, estruturaObj) {
  for (const [nome, conteudo] of Object.entries(estruturaObj)) {
    const caminhoCompleto = path.join(basePath, nome);

    if (typeof conteudo === 'object') {
      // É uma pasta
      if (!fs.existsSync(caminhoCompleto)) {
        fs.mkdirSync(caminhoCompleto, { recursive: true });
        console.log(`📁 Pasta criada: ${caminhoCompleto}`);
      }
      // Chama a função de novo para criar o que tem dentro
      criarEstrutura(caminhoCompleto, conteudo);
    } else {
      // É um arquivo
      if (!fs.existsSync(caminhoCompleto)) {
        fs.writeFileSync(caminhoCompleto, conteudo);
        console.log(`📄 Arquivo criado: ${caminhoCompleto}`);
      }
    }
  }
}

// Executa a criação na pasta atual onde o script está rodando
criarEstrutura(__dirname, estrutura);

console.log("\n🎉 Estrutura do Ninfetinhas CLUB criada com sucesso!");
console.log("Agora você só precisa colar o código do index e do preview dentro de app/page.js e app/preview/page.js.");