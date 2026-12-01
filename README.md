# PontuaAi — Aplicativo Mobile

Versão mobile do site PontuaAi, um app educacional para alunos e professores de
escolas técnicas (CPS). Feito com React Native e Expo, com autenticação e
dados no Supabase e correção de redação por IA via OpenRouter.

## Funcionalidades

- Alunos: matérias, conteúdos, perguntas, provas, redação (correção por IA),
  histórico e conta.
- Professores: cadastro de conteúdo, perguntas, provas, turmas, histórico e conta.
- Login/cadastro apenas com e-mail institucional:
  - `@aluno.cps.sp.gov.br` → conta de aluno
  - `@cps.sp.gov.br` → conta de professor
- Tema claro/escuro e notificações (toast).

## Tecnologias


| Expo | ~58 (Expo SDK 58) |
| React / React Native | 19 / 0.88 |
| Navegação | React Navigation (native-stack, bottom-tabs) |
| Backend | Supabase (`@supabase/supabase-js`) |
| IA | OpenRouter (`openrouter.ai/api/v1`) |
| Armazenamento local | AsyncStorage |

O projeto fica na pasta `mobile-pontuaAi/`. Rode todos os comandos dentro dela.

## Pré-requisitos

- Node.js 18+ e npm
- App **Expo Go** no celular (ou emulador Android/iOS)

## Como rodar

```bash
cd mobile-pontuaAi
npm install
npm start
#ou no lugar de npm start npx expo start --tunnel
```

Depois escaneie o QR Code com o Expo Go. Outros atalhos:
```bash
npm run android   # emulador Android
npm run ios       # simulador iOS (macOS)
npm run web       # navegador
# ou, se a rede bloquear a conexão local:
.\start-tunnel.ps1   # equivale a: npx expo start --tunnel
```

## Segurança

- Senhas são armazenadas como hash **SHA-256** (`expo-crypto`).
- Apenas e-mails institucionais são aceitos no cadastro.
- A `OPENROUTER_API_KEY` fica em `src/config/keys.js`, fora do versionamento.

## Repositório

<https://github.com/Pontua-Ai/Aplicativo>
