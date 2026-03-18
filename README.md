# 💸 Financinho

**Seu dinheirinho no lugar certo.**

O **Financinho** é uma aplicação web moderna de organização financeira pessoal, focada em simplicidade, clareza e experiência do usuário.
A proposta é ajudar pessoas a entenderem melhor seu dinheiro, criarem hábitos financeiros saudáveis e alcançarem seus objetivos.

---

## 🚀 Visão do Produto

O Financinho nasce com o objetivo de ser:

- Simples o suficiente para qualquer pessoa usar
- Poderoso o suficiente para evoluir com o usuário
- Amigável e não intimidador (finanças sem complicação)
- Escalável como produto SaaS

---

## ✨ Funcionalidades (MVP)

- 🔐 Autenticação de usuários (login e registro)
- 💰 Controle de receitas e despesas
- 📊 Dashboard com visão geral financeira
- 📂 Categorias personalizadas
- 🎯 Metas financeiras
- 📈 Gráficos de acompanhamento
- 📅 Histórico de transações

---

## 🧠 Diferenciais

- UX simples e intuitiva
- Identidade amigável com mascote
- Foco em educação financeira leve
- Base pronta para expansão (SaaS)

---

## 🏗️ Tecnologias

### Frontend

- Next.js 16 (App Router)
- React 19
- TypeScript
- TailwindCSS v4
- Material UI (MUI)
- React Hook Form + Zod

### Backend (em desenvolvimento)

- NestJS
- MongoDB
- JWT Authentication

---

## 📁 Estrutura do Projeto

```bash
src/
 ├── app/            # Rotas (App Router)
 ├── components/     # Componentes reutilizáveis
 ├── features/       # Domínios da aplicação
 ├── services/       # Integração com API
 ├── hooks/          # Hooks customizados
 ├── store/          # Estado global
 ├── types/          # Tipagens
 └── lib/            # Utils e configs
```

---

## ⚙️ Rodando o projeto

```bash
# instalar dependências
npm install

# rodar ambiente dev
npm run dev
```

Acesse em:

```
http://localhost:3000
```

---

## 🌍 Deploy

O frontend será hospedado na Vercel.

---

## 🔐 Segurança (planejado)

- Autenticação com JWT
- Hash de senha com bcrypt
- Validação de dados com Zod
- Proteção de rotas

---

## 💰 Monetização (futuro)

- Plano gratuito com funcionalidades básicas
- Plano premium com:
  - Insights financeiros
  - Exportação de relatórios
  - Metas avançadas
  - IA para sugestões financeiras

---

## 📈 Roadmap

- [x] Setup inicial
- [x] Tela de autenticação
- [ ] Dashboard
- [ ] CRUD de transações
- [ ] Integração com backend
- [ ] Metas financeiras
- [ ] Deploy produção
- [ ] Versão mobile

---

## 🧑‍💻 Autor

Desenvolvido por **Caio Silva**

---

## 📌 Status

🚧 Em desenvolvimento — MVP em construção

---

## 💡 Frase do produto

> “Pequeno no nome, gigante no seu controle financeiro.”
