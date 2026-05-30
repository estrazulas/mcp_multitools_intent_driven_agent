# Multiple MCP Tools Template

> 📚 Projeto criado durante as aulas da **Pós-Graduação em Engenharia de Software com IA Aplicada** da UNIPDS.
> 
> **Repositório Original:** https://github.com/unipds-engenharia-de-ia-aplicada/

## Visão Geral

Este projeto implementa um **agente inteligente** baseado em **LangGraph** que utiliza múltiplos servidores **MCP (Model Context Protocol)** para executar consultas em uma base de vendas, utilizando ferramentas MCPs de acesso a banco e disco para fazer relatorios dada pergunta em linguagem natural do usuario. 

O agente integra-se com o **OpenRouter** para acesso a modelos de IA de ponta e fornece um fluxo de processamento em duas etapas: identificação de intenção e execução de ações.

## 🏗️ Arquitetura

### Componentes Principais

#### **Graph** (`src/graph/`)
Implementação do fluxo de processamento LangGraph:

- **`state.ts`** - Define o estado compartilhado do grafo, incluindo:
  - Mensagens do histórico
  - Intenção identificada
  - Conteúdo e nome de arquivo
  - Tratamento de erros

- **`graph.ts`** - Orquestra o pipeline de processamento:
  - Nó de intenção (Intent Parser)
  - Nó de agente (Agent)
  - Fluxo condicional baseado em erros

- **`factory.ts`** - Fábrica para construir a instância do grafo

- **Nodes** (`nodes/`)
  - **`intentNode.ts`** - Identifica a intenção do usuário e determina o tipo de arquivo
  - **`agentNode.ts`** - Processa a ação baseada na intenção identificada

#### **Services** (`src/services/`)
Camada de integração com serviços externos:

- **`openRouterService.ts`** - Cliente para comunicação com OpenRouter:
  - Configuração de modelos de IA
  - Geração de respostas estruturadas com schemas Zod
  - Integração com ferramentas MCP

- **`mcpService.ts`** - Gerenciador de múltiplos servidores MCP:
  - MongoDB Tool
  - Filesystem Tool
  - CSV to JSON Tool

#### **Prompts** (`src/prompts/v1/`)
System prompts e templates de usuário:

- **`identifyIntent.ts`** - Define o prompt para identificação de intenção
- **`agentNode.ts`** - Define os prompts do agente

### Fluxo de Execução

```
Entrada do Usuário
       ↓
[Intent Parser Node] - Identifica intenção e tipo de arquivo
       ↓
  Erro? → FIM
       ↓
      NÃO
       ↓
[Agent Node] - Executa ação com ferramentas MCP
       ↓
   Resposta Final
```

## 🛠️ Ferramentas MCP Disponíveis

O projeto integra as seguintes ferramentas através do protocolo MCP:

1. **MongoDB Tool** - Interação com bases de dados MongoDB
2. **Filesystem Tool** - Leitura e escrita em sistema de arquivos
3. **CSV to JSON Tool** - Conversão de arquivos CSV para JSON

## 📦 Tecnologias Utilizadas

- **LangGraph** - Orquestração de fluxos de IA
- **LangChain** - Framework para aplicações com IA
- **OpenRouter** - Acesso a múltiplos modelos de IA
- **MCP Adapters** - Suporte a Model Context Protocol
- **Zod** - Validação e tipagem de schemas
- **Fastify** - Framework HTTP complementar
- **TypeScript** - Tipagem estática

## 🚀 Como Usar

### Pré-requisitos
- Node.js (versão LTS recomendada)
- npm ou yarn
- Arquivo `.env` com configurações necessárias

### Instalação

```bash
npm install
```

### Configuração do Ambiente

Criar arquivo `.env` na raiz do projeto com as variáveis necessárias:
```
OPENROUTER_API_KEY=sua_chave_aqui
# Outras variáveis conforme necessário
```

### Execução

**Modo desenvolvimento (com watch):**
```bash
npm run dev
```

**Modo produção:**
```bash
npm start
```

**Servir LangGraph:**
```bash
npm run langgraph:serve
```

## 🐳 Docker

### Infraestrutura

**Iniciar serviços:**
```bash
npm run docker:infra:up
```

**Parar serviços:**
```bash
npm run docker:infra:down
```

**Limpar volumes:**
```bash
npm run docker:infra:cleanup
```

**Ver logs:**
```bash
npm run docker:infra:logs
```

## 📝 Exemplos de Uso

### 1. Processar Dados de Vendas
```
Entrada: "Analise os dados de vendas e crie um relatório de receita"
Intenção: Identificada como análise de dados
Ação: Lê CSV, processa com MCP, gera relatório
```

### 2. Operações em Banco de Dados
```
Entrada: "Busque os últimos 10 registros de clientes"
Intenção: Identificada como query de dados
Ação: Conecta ao MongoDB, executa query retorna resultados
```

## 📂 Arquivos de Dados

- **`data/sales.csv`** - Dados de vendas
- **`data/sales-complete.csv`** - Dados de vendas completos
- **`reports/report.txt`** - Saída de relatórios
- **`reports/revenue_report.txt`** - Relatório de receita

## 🔧 Configuração

Arquivo `src/config.ts` contém as configurações:
- Modelos de IA disponíveis
- Temperatura e tokens máximos
- Credenciais do OpenRouter
- Configurações do MCP

## 📚 Referências

- [LangGraph Documentation](https://langchain-ai.github.io/langgraph/)
- [LangChain Documentation](https://python.langchain.com/)
- [Model Context Protocol](https://modelcontextprotocol.io/)
- [OpenRouter](https://openrouter.ai/)



**Desenvolvido com ❤️ durante a Pós-Graduação em Engenharia de Software com IA Aplicada**
