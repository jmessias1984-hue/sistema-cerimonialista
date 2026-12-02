# Sistema Cerimonialista - Viviane

Sistema simples e funcional de **Agendamento e Programacao de Eventos** com fluxo completo de **aprovacao de roteiros**, **controle de pagamentos** e **exportacao em PDF**.

Feito 100% com **HTML + CSS + JavaScript** (sem framework).

## Arquivos

```
├── index.html      → Interface principal
├── styles.css      → Estilos
├── script.js       → Logica e dados (localStorage)
└── README.md       → Este arquivo
```

## Como usar

1. Baixe ou clone o repositorio
2. Abra o arquivo `index.html` no navegador

Nao precisa instalar nada. Funciona direto.  
Os dados ficam salvos no **localStorage** do navegador.

## Funcionalidades

- Dashboard com estatisticas
- Cadastro de **Clientes**
- Cadastro de **Eventos** (com valor e status de pagamento)
- **Roteiros** com fluxo de aprovacao completo
- **Download do Roteiro em PDF** (para compartilhar com equipe e fornecedores)
- **Controle de Pagamento** do cliente:
  - Valor do contrato
  - Status (Pendente / Parcial / Pago)
  - Envio de comprovantes online (valor, data, forma e arquivo)
  - Calculo automatico de total pago e restante
- Historico de todas as mudancas de status
- Dados de exemplo ja incluidos (Casamento Ana & Pedro)

## Fluxo de Aprovacao

| Status atual              | Acao disponivel                      |
|---------------------------|--------------------------------------|
| Rascunho                  | Enviar para Revisao Interna          |
| Em Revisao Interna        | Enviar ao Cliente                    |
| Aguardando Cliente        | Marcar como Em Analise               |
| Em Analise do Cliente     | Aprovar ou Solicitar Ajustes         |
| Ajustes Solicitados       | Voltar para Revisao                  |
| Aprovado                  | Confirmar Aprovacao Final            |
| Aprovado Final            | Distribuir para Equipe               |
| Distribuido               | Gerar Versao de Execucao             |

## Autor

Cerimonialista **Viviane**
