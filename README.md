# 🪵 SGI-PE — Sistema de Gestão Integrado para Pequenas Empresas

> Projeto acadêmico de extensão universitária com aplicação real: modelagem e prototipação de sistema de gestão para a empresa **Moldura Cortada** (Pirapora – MG), desenvolvido como parte da disciplina de Projeto Interdisciplinar Prático e Extensão II do curso de Bacharelado em Engenharia de Software.

---

## 📋 Sobre o projeto

A **Moldura Cortada** é uma microempresa de fabricação de artefatos de madeira que operava inteiramente com planilhas Excel, sem controle centralizado de pedidos, estoque ou dados de clientes — e sem qualquer conformidade com a LGPD.

Este projeto propõe o **SGI-PE**: uma aplicação web que substitui as planilhas por um sistema integrado com:

- Gestão de pedidos com rastreamento de status
- Controle de estoque com alertas de nível mínimo
- Painel gerencial com indicadores em tempo real
- Autenticação segura com dois fatores (2FA)
- Conformidade básica com a **LGPD**

---

## 🌐 Protótipo Online

> **[▶ Visualizar protótipo em execução](https://juniocamposdev-cyber.github.io/sgi-pe_Prototipo-Faculdade/)**

Acesse o link acima para navegar pelas telas do sistema diretamente no navegador, sem precisar baixar nada.

---

## 🖥️ Protótipo — Telas principais

### Login com autenticação 2FA
![Tela de Login](wireframes/tela_login.png)

### Painel Gerencial (Dashboard)
![Dashboard](wireframes/tela_dashboard.png)

### Gestão de Pedidos
![Módulo de Pedidos](wireframes/tela_pedidos.png)

### Controle de Estoque
![Módulo de Estoque](wireframes/tela_estoque.png)

> 💡 Os wireframes são interativos — abra os arquivos `.html` da pasta `/wireframes` no navegador para navegar pelas telas.

---

## 🏗️ Arquitetura proposta

```
┌─────────────────┐     REST API      ┌─────────────────┐
│   Frontend      │ ◄───────────────► │    Backend      │
│  React.js       │                   │  Node.js +      │
│  Tailwind CSS   │                   │  Express.js     │
└─────────────────┘                   └────────┬────────┘
                                               │
                                       ┌───────▼────────┐
                                       │   PostgreSQL    │
                                       │   (Supabase)    │
                                       └────────────────┘
```

**Padrão arquitetural:** MVC (Model-View-Controller)

---

## 🛠️ Stack tecnológica

| Camada | Tecnologia | Finalidade |
|--------|-----------|------------|
| Frontend | React.js + Tailwind CSS | Interface responsiva |
| Backend | Node.js + Express.js | API RESTful |
| Banco de dados | PostgreSQL (Supabase) | Dados relacionais em nuvem |
| Autenticação | Bcrypt + JWT | Segurança e sessões |
| 2FA | Nodemailer | Verificação por e-mail |
| Gráficos | Chart.js | Dashboard gerencial |
| Relatórios | jsPDF | Exportação em PDF |
| Prototipação | Figma + HTML/CSS | Wireframes navegáveis |

---

## 📦 Estrutura do repositório

```
sgi-pe/
│
├── wireframes/          # Protótipo navegável das telas principais
│   ├── tela_login.html
│   ├── tela_dashboard.html
│   ├── tela_pedidos.html
│   └── tela_estoque.html
│
├── frontend/            # Aplicação React (em desenvolvimento)
│   ├── src/
│   │   ├── components/
│   │   ├── pages/
│   │   └── services/
│   └── package.json
│
├── backend/             # API Node.js (em desenvolvimento)
│   ├── src/
│   │   ├── controllers/
│   │   ├── models/
│   │   ├── routes/
│   │   └── middlewares/
│   └── package.json
│
└── docs/
    └── ACE_II_Moldura_Cortada_FINAL.docx   # Relatório técnico completo
```

---

## 📐 Requisitos implementados no protótipo

| Código | Requisito | Status |
|--------|-----------|--------|
| RF01 | Cadastro de usuários e perfis | ✅ Prototipado |
| RF02 | Autenticação com dois fatores (2FA) | ✅ Prototipado |
| RF03 | Gestão de clientes | ✅ Prototipado |
| RF04 | Gestão de fornecedores | ✅ Prototipado |
| RF05 | Controle de estoque com alertas | ✅ Prototipado |
| RF06 | Registro e acompanhamento de pedidos | ✅ Prototipado |
| RF07 | Painel gerencial (dashboard) | ✅ Prototipado |
| RF08 | Relatórios exportáveis em PDF | 🔄 Planejado |
| RF09 | Log de auditoria | 🔄 Planejado |
| RF10 | Política de retenção LGPD | 🔄 Planejado |

---

## 🗄️ Modelo de dados (simplificado)

```
usuario ──────── log_auditoria
   │
   ▼
pedido ──────────── cliente
   │
   └── pedido_material ── material ── fornecedor
```

**Entidades principais:** `usuario`, `cliente`, `fornecedor`, `material`, `pedido`, `pedido_material`, `log_auditoria`

---

## 🔒 Segurança e LGPD

- Senhas armazenadas com **hash bcrypt**
- Comunicação via **HTTPS**
- **Autenticação 2FA** por e-mail
- **Controle de acesso por perfil** (admin / operador)
- **Log de auditoria** de todas as operações
- **Política de retenção** de dados configurável
- Aplicação dos princípios da LGPD: finalidade, necessidade, segurança e transparência

---

## 🚀 Como rodar os wireframes localmente

```bash
# Clone o repositório
git clone https://github.com/seu-usuario/sgi-pe.git
cd sgi-pe

# Abra qualquer wireframe no navegador
open wireframes/tela_login.html       # macOS
xdg-open wireframes/tela_login.html  # Linux
start wireframes\tela_login.html      # Windows
```

---

## 📄 Documentação

O relatório técnico completo (`docs/ACE_II_Moldura_Cortada_FINAL.docx`) contém:

- Diagnóstico da empresa (maturidade digital)
- Levantamento e especificação de requisitos (RF/RNF)
- Diagramas de casos de uso e atividades
- Modelo de dados (ER simplificado)
- Descrição detalhada de cada tela do protótipo
- Validação com o gestor da empresa
- Registro de carga horária (56h)

---

## 👨‍💻 Autor

**Junio César Rodrigues Campos**  
Bacharelado em Engenharia de Software — Centro Universitário Unintegracao 

📧 juniocampos.dev@gmail.com  
📍 Pirapora – MG

---

## 📝 Licença

Este projeto foi desenvolvido para fins acadêmicos como atividade curricular de extensão universitária (ACE II). O código produzido é de livre uso para fins de estudo.
