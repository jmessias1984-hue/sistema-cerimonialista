# Sistema Cerimonialista

Sistema completo de **Agendamento e Programação de Eventos** com fluxo profissional de **aprovação de roteiros**.

Desenvolvido especialmente para cerimonialistas.

## Funcionalidades

- Dashboard com visão geral
- Cadastro e listagem de **Eventos**
- Cadastro e listagem de **Clientes**
- Gestão completa de **Roteiros** com versionamento
- **Fluxo de Aprovação** completo e controlado:
  - Rascunho → Revisão Interna → Aguardando Cliente → Em Análise → Ajustes / Aprovado → Aprovado Final → Distribuído → Versão de Execução
- Histórico completo de todas as mudanças de status
- Comentários obrigatórios ao solicitar ajustes
- Bloqueio automático após Aprovação Final

## Stack

- **Next.js 14** (App Router)
- **TypeScript**
- **Prisma** + **SQLite**
- **Tailwind CSS**
- Server Actions

## Como rodar localmente

```bash
# 1. Clone o repositório
git clone https://github.com/jmessias1984-hue/sistema-cerimonialista.git
cd sistema-cerimonialista

# 2. Instale as dependências
npm install

# 3. Configure o banco de dados
npx prisma db push

# 4. Popule com dados de exemplo
npm run db:seed

# 5. Inicie o servidor de desenvolvimento
npm run dev
```

Acesse: [http://localhost:3000](http://localhost:3000)

## Dados de exemplo incluídos

Após o seed você terá:

- 1 Cerimonialista
- 1 Cliente (Ana e Pedro Silva)
- 1 Evento de Casamento completo
- 1 Roteiro com 9 itens já cadastrados
- Histórico inicial de criação

## Fluxo de Aprovação implementado

| Status                  | Quem age          | Próximas ações possíveis          |
|-------------------------|-------------------|-----------------------------------|
| Rascunho                | Cerimonialista    | Enviar para Revisão Interna       |
| Em Revisão Interna      | Cerimonialista    | Enviar ao Cliente                 |
| Aguardando Cliente      | Sistema/Cliente   | Marcar Em Análise                 |
| Em Análise do Cliente   | Cliente           | Aprovar ou Solicitar Ajustes      |
| Ajustes Solicitados     | Cerimonialista    | Voltar para Revisão               |
| Aprovado                | Cliente           | Confirmar Aprovação Final         |
| Aprovado Final          | Cerimonialista    | Distribuir / Gerar Versão Execução |
| Distribuído             | Cerimonialista    | Gerar Versão de Execução         |

## Estrutura do Projeto

```
src/
├── app/
│   ├── actions/          # Server Actions
│   ├── eventos/          # Páginas de eventos
│   ├── clientes/
│   ├── roteiros/
│   └── page.tsx          # Dashboard
├── components/           # Componentes React
└── lib/                  # Utilitários e Prisma
prisma/
├── schema.prisma         # Modelagem completa
└── seed.ts               # Dados de exemplo
```

## Próximos passos sugeridos

- [ ] Autenticação real (NextAuth)
- [ ] Papel de Cliente com login próprio
- [ ] Edição visual do roteiro (drag-and-drop)
- [ ] Exportação do roteiro em PDF
- [ ] Notificações por e-mail
- [ ] Agenda visual (calendário)
- [ ] Multi-tenant (vários cerimonialistas)

---

Desenvolvido para facilitar a vida de quem organiza momentos especiais.
