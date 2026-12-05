const fs = require('fs');
const path = require('path');

const estrutura = {
  'app': {
    'globals.css': '',
    'layout.js': `export const metadata = { title: '𝗡𝗶𝗻𝗳𝗲𝘁𝗶𝗻𝗵𝗮𝘀 𝗖𝗟𝗨𝗕 🍑🤩' };\n\nexport default function RootLayout({ children }) {\n  return (\n    <html lang="pt-BR">\n      <body>{children}</body>\n    </html>\n  );\n}`,
    'page.js': `export default function Home() {\n  return <div>Home</div>;\n}`,
    'admin': {
      'page.js': `export default function Admin() {\n  return <div>Admin</div>;\n}`
    },
    'preview': {
      'page.js': `export default function Preview() {\n  return <div>Preview</div>;\n}`
    },
    'api': {
      'auth': {
        'route.js': `import { NextResponse } from 'next/server';\n\nexport async function POST(request) {\n  return NextResponse.json({ success: true });\n}`
      },
      'data': {
        'route.js': `import { NextResponse } from 'next/server';\n\nexport async function GET() {\n  return NextResponse.json({ success: true });\n}`
      }
    }
  }
};

function criar(base, obj) {
  for (const [nome, conteudo] of Object.entries(obj)) {
    const caminho = path.join(base, nome);
    if (typeof conteudo === 'object') {
      if (!fs.existsSync(caminho)) fs.mkdirSync(caminho, { recursive: true });
      criar(caminho, conteudo);
    } else {
      if (!fs.existsSync(caminho)) {
        fs.writeFileSync(caminho, conteudo);
        console.log('Criado:', caminho);
      }
    }
  }
}

criar(__dirname, estrutura);
console.log('Estrutura criada com sucesso!');