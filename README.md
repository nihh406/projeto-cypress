# 🧪 Projeto de Automação de Testes - Cypress

Este repositório contém a automação de testes End-to-End (E2E) para o site [Automation Exercise](https://automationexercise.com/), desenvolvido como requisito da avaliação parcial da disciplina.

## 📋 Escopo do Projeto

O objetivo foi automatizar os fluxos críticos da aplicação utilizando **Cypress** e **Faker.js** para geração de dados dinâmicos.

### Casos de Teste Cobertos (Test Cases):

O projeto cobre os seguintes cenários, conforme solicitado:

| ID | Cenário de Teste | Status |
|----|------------------|--------|
| **TC01** | Cadastrar Usuário (com dados dinâmicos via Faker) | ✅ Concluído |
| **TC02** | Login com usuário e senha corretos | ✅ Concluído |
| **TC03** | Login com email ou senha incorretos | ✅ Concluído |
| **TC04** | Logout do usuário | ✅ Concluído |
| **TC05** | Tentar cadastrar email já existente | ✅ Concluído |
| **TC06** | Envio de formulário de contato (Contact Us) | ✅ Concluído |
| **TC08** | Verificar página de Produtos | ✅ Concluído |
| **TC09** | Pesquisar Produto | ✅ Concluído |
| **TC10** | Verificar assinatura (Subscription) na Home | ✅ Concluído |
| **TC15** | Realizar pedido: Cadastro antes do Checkout | ✅ Concluído |

---

## 🛠️ Tecnologias Utilizadas

* **[Cypress](https://www.cypress.io/):** Framework de automação de testes.
* **[Faker.js](https://fakerjs.dev/):** Biblioteca para gerar nomes, emails e dados aleatórios para os cadastros.
* **Node.js:** Ambiente de execução.

---

## 🚀 Como rodar o projeto

### 1. Pré-requisitos
Certifique-se de ter o **Node.js** instalado em sua máquina.

### 2. Instalação
Clone o repositório e instale as dependências:

```bash
npm install
