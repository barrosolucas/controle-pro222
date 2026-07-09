# 🚀 Deploy Rápido - GitHub + Vercel

## Passo 1: Subir no GitHub

### Se é primeira vez:

```bash
# Navegar para a pasta do projeto
cd controle-pro-corrigido

# Inicializar git
git init

# Adicionar todos os arquivos
git add .

# Fazer commit inicial
git commit -m "Initial commit: Controle PRO com CRUD de casas"

# Criar repo vazio no GitHub (GitHub.com → New Repository → sem README)

# Conectar ao repo remoto (substitua seu-usuario)
git remote add origin https://github.com/seu-usuario/controle-pro.git
git branch -M main
git push -u origin main
```

### Se já tem repo e quer limpar:

```bash
# Deletar tudo que tá lá
cd seu-repo-antigo

# Remover todos os arquivos
git rm -r .

# Deletar os arquivos soltos
git commit -m "Clean: remove old files"

# Copiar a pasta corrigida
cp -r ../controle-pro-corrigido/* .

# Fazer commit
git add .
git commit -m "feat: add corrected Controle PRO structure"
git push origin main
```

---

## Passo 2: Deploy no Vercel

### Opção A: Web (Mais fácil)

1. Abrir [vercel.com](https://vercel.com)
2. Clique em **Sign Up** → **Continue with GitHub**
3. Autorize o Vercel
4. Clique em **Add New** → **Project**
5. Selecione o repo `controle-pro`
6. Clique **Import**
7. Deixe tudo padrão, clique **Deploy**
8. Espere ~3 minutos ☕
9. Seu app tá online!

### Opção B: CLI (Terminal)

```bash
npm install -g vercel
cd seu-projeto
vercel
# Siga as instruções na tela
```

---

## Passo 3: Ativar Deploys Automáticos

Toda vez que você faz `git push`, Vercel redeploy automático:

```bash
# Editar código
nano src/app/conciliacao/page.tsx

# Commitar e fazer push
git add .
git commit -m "feat: adicionar validação melhorada"
git push origin main

# Vercel detecta o push e redeploy sozinho ✅
```

---

## Passo 4: Custom Domain (Opcional)

Se quiser usar seu próprio domínio:

1. Vercel → Seu projeto → **Settings** → **Domains**
2. Clique **Add**
3. Coloque seu domínio
4. Siga as instruções para mudar os nameservers

---

## ✅ Checklist Final

- [ ] Todos os arquivos estão em `src/` (app, components, globals.css)
- [ ] `package.json` existe na raiz
- [ ] Configs existem (tsconfig, tailwind, next.config, etc)
- [ ] `.gitignore` está lá
- [ ] Repo foi criado no GitHub
- [ ] `git push` foi executado
- [ ] Vercel foi sincronizado
- [ ] Deploy foi bem-sucedido ✅

---

## Troubleshooting

### ❌ "Build failed" no Vercel
- Clique no deploy que falhou
- Vá em **Logs** → procure a mensagem de erro em vermelho
- Copie a mensagem aqui!

### ❌ "Couldn't find any `pages` or `app` directory"
- Verifica se a pasta `src/app/` existe
- Se não existir, todos os arquivos .tsx precisam estar dentro de `src/app/`

### ❌ "GitHub Authentication failed"
- Vercel → **Settings** → **Git** → Desconectar GitHub
- Reconectar e autorizar novamente

---

## Resumo (Tldr)

```bash
# 1. Preparar projeto
cd controle-pro-corrigido

# 2. Fazer git
git init
git add .
git commit -m "Initial: Controle PRO"
git remote add origin https://github.com/seu-usuario/controle-pro.git
git push -u origin main

# 3. Deploy no Vercel (web)
# vercel.com → Add Project → Select repo → Deploy

# 4. Pronto! 🚀
```

**Seu app tá 24/7 online na Vercel!**
