# 111A.COM Landing Page - Guia de Customização

Este guia explica como você pode modificar as imagens do projeto e como configurar o PWA (Progressive Web App) para que os usuários possam instalar o aplicativo diretamente no celular.

## 1. Como Modificar as Imagens

Atualmente, o projeto utiliza URLs externas para as imagens. Você tem duas opções para alterá-las:

### Opção A: Usar imagens locais (Recomendado)
Para não depender de links externos e evitar erros de domínio não configurado:
1. Crie uma pasta chamada `public` na raiz do projeto (se não existir).
2. Coloque suas imagens dentro da pasta `public` (ex: `fundo.jpg`, `icone.png`, `print1.jpg`).
3. No arquivo `app/page.tsx`, altere o `src` das tags `<Image />` para o caminho local, começando com `/`. 
   
**Exemplo:**
```tsx
<Image src="/icone.png" alt="Icone do App" fill />
```

### Opção B: Usar novos links externos
Se você for usar links de outros sites (como Imgur, S3, etc), o Next.js exige que você autorize o domínio por segurança.
1. Abra o arquivo `next.config.ts`.
2. Adicione o novo domínio na lista `remotePatterns`:
   ```typescript
   {
     protocol: 'https',
     hostname: 'SEU_NOVO_DOMINIO.com',
     port: '',
     pathname: '/**',
   }
   ```
3. Salve o arquivo e altere o `src` no arquivo `app/page.tsx` com o novo link.

---

## 2. Como Configurar o PWA para Instalação Real

O botão de "Instalação Rápida" atualmente abre um modal simulando o download e instruindo o usuário a adicionar o site à tela de início. Para que o navegador reconheça o site como um aplicativo instalável (PWA) de verdade, siga os passos abaixo:

### Passo 1: Criar o `manifest.json`
Crie um arquivo chamado `manifest.json` dentro da pasta `public` com o seguinte conteúdo:

```json
{
  "name": "111A.COM",
  "short_name": "111A",
  "description": "Jogue os melhores jogos de cassino e slots no seu celular.",
  "start_url": "/",
  "display": "standalone",
  "background_color": "#1a1b26",
  "theme_color": "#ff7b00",
  "icons": [
    {
      "src": "/icon-192x192.png",
      "sizes": "192x192",
      "type": "image/png"
    },
    {
      "src": "/icon-512x512.png",
      "sizes": "512x512",
      "type": "image/png"
    }
  ]
}
```

### Passo 2: Adicionar os Ícones do App
Você precisa colocar duas imagens do seu ícone na pasta `public` para que o celular saiba qual ícone usar na tela inicial:
- Uma imagem com tamanho exato de **192x192 pixels** (nomeie como `icon-192x192.png`)
- Uma imagem com tamanho exato de **512x512 pixels** (nomeie como `icon-512x512.png`)

### Passo 3: Linkar o Manifest no Projeto
Abra o arquivo `app/layout.tsx` e adicione a tag do manifest dentro da exportação `metadata`:

```typescript
export const metadata: Metadata = {
  title: '111A.COM',
  description: 'Landing page do app 111A.COM',
  manifest: '/manifest.json', // <-- Adicione esta linha
  themeColor: '#ff7b00',
};
```

### Passo 4 (Opcional para Android): Service Worker
Para que o PWA funcione offline e exiba o banner nativo de instalação no Android, é recomendado usar a biblioteca `next-pwa`.
1. Instale rodando no terminal: `npm install next-pwa`
2. Configure no seu `next.config.ts` envolvendo a configuração atual com o plugin do PWA.

*Nota: Com o `manifest.json` e os ícones configurados, os navegadores (como Chrome no Android e Safari no iOS) já permitirão que o usuário "Adicione à Tela de Início", transformando o site em um App.*
