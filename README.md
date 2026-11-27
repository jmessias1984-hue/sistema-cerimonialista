# Sistema Cerimonialista

Sistema simples e funcional de **Agendamento e Programação de Eventos** com fluxo completo de **aprovação de roteiros**.

Feito 100% com **HTML + CSS + JavaScript** (sem framework).

## Arquivos

```
├── index.html      → Interface principal
├── styles.css      → Estilos
├── script.js       → Lógica e dados (localStorage)
└── README.md       → Este arquivo
```

## Como usar

1. Baixe ou clone o repositório
2. Abra o arquivo `index.html` no navegador

Não precisa instalar nada. Funciona direto.

Os dados ficam salvos no **localStorage** do navegador.

## Funcionalidades

- Dashboard com estatísticas
- Cadastro de **Clientes**
- Cadastro de **Eventos**
- **Roteiros** com fluxo de aprovação completo:
  - Rascunho → Revisão Interna → Aguardando Cliente → Em Análise → Ajustes / Aprovado → Aprovado Final → Distribuído → Versão de Execução
- Histórico de todas as mudanças de status
- Comentário obrigatório ao solicitar ajustes
- Dados de exemplo já incluídos (Casamento Ana & Pedro)

## Fluxo de Aprovação

| Status atual              | Ação disponível                      |
|---------------------------|--------------------------------------|
| Rascunho                  | Enviar para Revisão Interna          |
| Em Revisão Interna        | Enviar ao Cliente                    |
| Aguardando Cliente        | Marcar como Em Análise               |
| Em Análise do Cliente     | Aprovar ou Solicitar Ajustes         |
| Ajustes Solicitados       | Voltar para Revisão                  |
| Aprovado                  | Confirmar Aprovação Final            |
| Aprovado Final            | Distribuir para Equipe               |
| Distribuído               | Gerar Versão de Execução             |

## Autor

Desenvolvido para cerimonialistas que precisam de organização simples e eficiente.
