import './globals.css';

export const metadata = {
  title: '𝗡𝗶𝗻𝗳𝗲𝘁𝗶𝗻𝗵𝗮𝘀 𝗖𝗟𝗨𝗕 🍑🤩',
  description: 'Preview do canal no Telegram',
};

export default function RootLayout({ children }) {
  return (
    <html lang="pt-BR">
      <head>
        <link href="https://fonts.googleapis.com/css2?family=Roboto:wght@400;500;700&display=swap" rel="stylesheet" />
      </head>
      <body>{children}</body>
    </html>
  );
}