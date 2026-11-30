# Undercut — app para fãs de F1 (v0.1)

App em **React Native + Expo** (iPhone e Android), com navegação por arquivos (Expo Router) e TypeScript.

## O que já tem nesta versão

- **Abertura animada**: 5 luzes de largada, carro de F1 cruzando a tela e a marca UNDERCUT (toque para pular).
- **Boas-vindas** e **escolha de equipes** (fica salvo no aparelho).
- **Hoje**: notícias principais, card da próxima corrida com contagem regressiva e mundial de pilotos.
- **Corrida**: pista de Yas Marina em 3D (arraste para girar), horários em Brasília, clima e folha "Notícias do GP".
- **Pistas**: 24 circuitos com traçado real, filtros por região e ficha completa (recordes, história, curiosidades) com pista em 3D.
- **Equipes**: 11 equipes com logo, pilotos, pontos, seguir (estrela) e última notícia; tela de cada equipe com abas.
- **Notícias**: leitor com barra de progresso, fotos com crédito no rodapé e bloco "Créditos das imagens".
- **Salvos**: notícias marcadas para ler depois.
- Barra de abas flutuante com vidro, cada aba com uma cor do grid.

## Como rodar no seu computador

Pré-requisito: [Node.js 20 ou mais novo](https://nodejs.org).

```bash
cd undercut
npm install
npx expo install --fix   # alinha as versões dos pacotes com a versão do Expo
npx expo start
```

Depois:

- **No celular**: instale o app **Expo Go** (App Store / Google Play) e leia o QR code que aparece no terminal.
- **No navegador**: aperte `w` no terminal.

Se algum pacote reclamar de versão, rode `npx expo install --fix` de novo e reinicie com `npx expo start -c`.

## Estrutura

```
app/                  telas (cada arquivo é uma rota)
  intro.tsx           abertura animada
  welcome.tsx         boas-vindas
  pick-teams.tsx      escolha de equipes
  (tabs)/             abas: index (Hoje), race, circuits, teams, saved
  team/[id].tsx       detalhe da equipe
  circuit/[id].tsx    detalhe do circuito
  article/[id].tsx    leitor de notícia
src/
  theme.ts            cores, fontes e paleta do grid
  data/               equipes, notícias, circuitos e próxima corrida
  components/         Track3D (pista 3D), TrackMini, F1Car, componentes de UI
  state/AppState.tsx  equipes seguidas, salvos e onboarding (AsyncStorage)
assets/               ícone, splash, logos das equipes e fotos da Alpine
```

## Dados e próximos passos

Nesta versão os dados ficam **fixos no código** (`src/data/`), atualizados até o GP do Catar 2026. Para o app se atualizar sozinho, o próximo passo é ligar uma fonte de dados (resultados, calendário e notícias) — por exemplo uma API de F1 com um banco no Supabase.

## Direitos de uso — conferir antes de publicar

- **Logos das equipes** (`assets/logos/`): vieram do brandlogos.net, que não concede licença. Peça os arquivos oficiais às equipes. Falta o logo da Aston Martin.
- **Fotos da Alpine** (`assets/photos/`): material de imprensa, **somente uso editorial**; o documento recebido não informa a data de fim dos direitos.
- **Fotos de notícias** marcadas como "FOTO LICENCIADA": espaços reservados para fotos com licença (agência, divulgação das equipes ou Creative Commons).
- **Traçados dos circuitos**: projeto f1-circuits de Tomislav Bacinger, licença MIT (crédito exibido no app).
- **Dados dos circuitos**: f1-circuits.com.
- **Nome "Undercut"**: já existe um app de palpites de F1 com esse nome na App Store e um projeto de cronometragem "Undercut F1". Verifique marca registrada antes de publicar.
- O app não usa o logo nem a marca oficial da Fórmula 1.
