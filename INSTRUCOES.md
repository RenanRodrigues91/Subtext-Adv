# Ferramenta de Substituição de Texto - Instruções

## 📱 OPÇÃO 1: Deploy Online (Acesso no Celular e Computador)

Esta é a melhor opção para acessar do celular!

### Passo a Passo:

1. **Criar conta no Vercel (grátis)**
   - Acesse: https://vercel.com/signup
   - Faça login com GitHub, GitLab ou e-mail

2. **Instalar Vercel CLI**
   - Abra o terminal na pasta do projeto
   - Execute: `npm install -g vercel`

3. **Fazer o Deploy**
   - No terminal, na pasta do projeto, execute: `vercel`
   - Na primeira vez, faça login quando solicitado
   - Responda as perguntas:
     - "Set up and deploy?"  → **YES**
     - "Which scope?"        → Escolha sua conta
     - "Link to existing project?" → **NO**
     - "Project name?"       → Pressione Enter (usar o padrão)
     - "In which directory?" → Pressione Enter (usar ./)
     - "Override settings?"  → **NO**

4. **Pronto!**
   - O Vercel vai gerar um link (ex: https://seu-projeto.vercel.app)
   - Acesse esse link de qualquer dispositivo
   - Salve o link na tela inicial do celular para acesso rápido

### Como Atualizar a Aplicação:
- Sempre que fizer mudanças, execute: `vercel --prod`

---

## 💻 OPÇÃO 2: Rodar Localmente no Computador

### Requisitos:
- Node.js instalado (https://nodejs.org)

### Passo a Passo:

1. **Salvar os Arquivos**
   - Copie toda a pasta do projeto para um local seguro no seu computador
   - Exemplo: `C:\Meus Projetos\substituicao-texto` (Windows)
   - Exemplo: `~/Projetos/substituicao-texto` (Mac/Linux)

2. **Instalar Dependências (primeira vez apenas)**
   ```bash
   npm install
   ```

3. **Rodar a Aplicação**
   ```bash
   npm run dev
   ```

4. **Acessar**
   - Abra o navegador em: http://localhost:5173
   - A aplicação ficará rodando enquanto o terminal estiver aberto

5. **Para Parar**
   - Pressione `Ctrl + C` no terminal

### Criar um Atalho (Windows):
1. Crie um arquivo chamado `iniciar.bat` na pasta do projeto
2. Adicione este conteúdo:
   ```
   @echo off
   npm run dev
   ```
3. Clique duas vezes neste arquivo para iniciar a aplicação

### Criar um Atalho (Mac/Linux):
1. Crie um arquivo chamado `iniciar.sh` na pasta do projeto
2. Adicione este conteúdo:
   ```bash
   #!/bin/bash
   npm run dev
   ```
3. Dê permissão de execução: `chmod +x iniciar.sh`
4. Execute: `./iniciar.sh`

---

## 📋 Como Usar a Ferramenta

1. **Cole o Texto Original**
   - No campo "Texto Original", cole seu texto com marcadores
   - Use marcadores como: [NOME], [PROCESSO], [ACAO], [PROCESSADO], [VALOR]

2. **Preencha os Campos**
   - Nome Completo → substitui [NOME]
   - Número do Processo → substitui [PROCESSO]
   - Ação do Processo → substitui [ACAO]
   - Processado → substitui [PROCESSADO]
   - Valor do Processo → substitui [VALOR] e converte automaticamente para extenso

3. **Veja o Resultado**
   - O texto processado aparece automaticamente no lado direito
   - Clique em "Copiar" para copiar o resultado

4. **Limpar Tudo**
   - Clique em "Limpar" para resetar todos os campos

---

## 🎯 Exemplo de Uso

**Texto Original:**
```
O processo [PROCESSO] referente à ação de [ACAO] contra [PROCESSADO],
em nome de [NOME], tem valor de [VALOR].
```

**Preenchendo os Campos:**
- Nome Completo: João da Silva
- Número do Processo: 1234567-89.2024.8.01.0001
- Ação do Processo: Cobrança
- Processado: Empresa XYZ Ltda
- Valor do Processo: R$ 12.800,78

**Resultado:**
```
O processo 1234567-89.2024.8.01.0001 referente à ação de Cobrança contra Empresa XYZ Ltda,
em nome de João da Silva, tem valor de R$ 12.800,78 (doze mil e oitocentos reais e setenta e oito centavos).
```

---

## 🆘 Problemas Comuns

### "Command not found: npm"
- Você precisa instalar o Node.js: https://nodejs.org

### "Port 5173 already in use"
- Já existe uma instância rodando
- Feche o terminal anterior ou use outra porta: `npm run dev -- --port 3000`

### Deploy não funciona
- Verifique se está logado no Vercel: `vercel login`
- Verifique se tem internet

---

## 📞 Informações Técnicas

- **Framework:** React + TypeScript + Vite
- **Estilização:** Tailwind CSS
- **Ícones:** Lucide React
- **Database:** Supabase (já configurado)

---

## 🔐 Variáveis de Ambiente

O arquivo `.env` já está configurado com as credenciais do Supabase.
Mantenha este arquivo seguro e não compartilhe publicamente.
