import type {Metadata} from 'next';
import './globals.css'; // Global styles

export const metadata: Metadata = {
  title: '7KBet - Download Grátis',
  description: 'Baixe o app 7KBet gratuitamente e aproveite as melhores apostas esportivas e jogos de cassino online. Experimente a emoção das apostas com segurança e diversão garantida!',
};

export default function RootLayout({children}: {children: React.ReactNode}) {
  return (
    <html lang="en">
      <body suppressHydrationWarning>{children}</body>
    </html>
  );
}
