# SIGE - Sistema Integrado de Gestão Empresarial

## 🎯 Visão Geral

SIGE é um **Sistema Integrado de Gestão Empresarial** construído com React, Vite e Bootstrap 5. O projeto segue a arquitetura de **três camadas**:

1. **Landing Page** - Site público para marketing da empresa
2. **Sistema de Autenticação** - Login seguro com Context API
3. **Dashboard** - Painel administrativo com gráficos e análises

## 📋 Fluxo do Usuário

```
Landing Page (/) → Login (/login) → Dashboard (/dashboard)
```

## 🏗️ Estrutura do Projeto

```
sige-project/
├── src/
│   ├── pages/
│   │   ├── LandingPage.jsx      # Página de apresentação/marketing
│   │   ├── LoginPage.jsx         # Página de autenticação
│   │   └── Dashboard.jsx         # Painel administrativo
│   │
│   ├── components/
│   │   ├── ProtectedRoute.jsx    # Rota protegida por autenticação
│   │   ├── DashboardNavbar.jsx   # Barra de navegação do dashboard
│   │   ├── SmallBox.jsx          # Widget de KPI pequeno
│   │   ├── InfoBox.jsx           # Widget de informação
│   │   └── charts/
│   │       ├── LineChart.jsx     # Gráfico de linhas
│   │       ├── BarChart.jsx      # Gráfico de barras
│   │       ├── PieChart.jsx      # Gráfico de pizza
│   │       └── DonutChart.jsx    # Gráfico de área
│   │
│   ├── context/
│   │   └── AuthContext.jsx       # Context para autenticação global
│   │
│   ├── hooks/
│   │   └── useAuth.js            # Hook personalizado para useAuth
│   │
│   ├── styles/
│   │   ├── LandingPage.css       # Estilos da landing page
│   │   ├── LoginPage.css         # Estilos da página de login
│   │   └── Dashboard.css         # Estilos do dashboard
│   │
│   ├── App.jsx                   # Componente principal com Router
│   ├── App.css                   # Estilos globais
│   ├── main.jsx                  # Entry point
│   └── index.clean.css           # Reset CSS
│
├── package.json                  # Dependências do projeto
├── vite.config.js               # Configuração do Vite
└── index.html                   # HTML template
```

## 🚀 Como Usar

### 1. Instalação de Dependências

```bash
cd sige-project
npm install
```

### 2. Iniciar Servidor de Desenvolvimento

```bash
npm run dev
```

A aplicação estará disponível em: `http://localhost:5177` (ou a próxima porta disponível)

### 3. Build para Produção

```bash
npm run build
```

## 📱 Funcionalidades Implementadas

### Landing Page (/)
- ✅ Navbar com navegação
- ✅ Hero section com CTA
- ✅ Seção de recursos (6 cards)
- ✅ Seção de preços (3 planos)
- ✅ Seção sobre a empresa
- ✅ Footer completo
- ✅ Design responsivo
- ✅ Animações suaves

### Página de Login (/login)
- ✅ Formulário de autenticação
- ✅ Integração com AuthContext
- ✅ Botão de demo (credenciais: demo@sige.com / 123456)
- ✅ Simulação de autenticação
- ✅ Redirecionamento automático
- ✅ Armazenamento no localStorage
- ✅ Design moderno com gradiente

### Dashboard (/dashboard)
- ✅ Proteção de rota (ProtectedRoute)
- ✅ Navbar com dropdown do usuário
- ✅ 4 KPI Cards (SmallBox)
- ✅ 4 Info Boxes com ícones
- ✅ Gráfico de linhas (Vendas vs Receita)
- ✅ Gráfico de pizza (Distribuição de produtos)
- ✅ Gráfico de barras (Lucro vs Despesa)
- ✅ Gráfico de área (Crescimento)
- ✅ Tabela de atividades recentes
- ✅ Layout responsivo
- ✅ Tema personalizado

## 🔐 Autenticação

O sistema usa **React Context API** para gerenciar autenticação:

### AuthContext
- `user` - Dados do usuário logado
- `isAuthenticated` - Status de autenticação
- `login(email, password)` - Função de login
- `logout()` - Função de logout
- `loading` - Status de carregamento

### Usar o Hook useAuth

```javascript
import { useAuth } from '../hooks/useAuth'

function MyComponent() {
  const { user, logout, isAuthenticated } = useAuth()
  
  return (
    <div>
      {isAuthenticated && <p>Bem-vindo, {user.name}!</p>}
    </div>
  )
}
```

## 📊 Gráficos (ApexCharts)

O projeto integra a biblioteca **ApexCharts** com componentes reutilizáveis:

- **LineChart** - Gráficos de linha com múltiplas séries
- **BarChart** - Gráficos de barras/colunas
- **PieChart** - Gráficos de pizza/rosca
- **AreaChart** - Gráficos de área

## 🎨 Design e Styling

- **Bootstrap 5.3.8** - Framework CSS
- **Cores Principais**: 
  - Primária: #0d6efd (Azul)
  - Sucesso: #198754 (Verde)
  - Aviso: #ffc107 (Amarelo)
  - Perigo: #dc3545 (Vermelho)

## 🔄 Dados de Teste

### Credenciais de Login
- **Email**: demo@sige.com
- **Senha**: 123456

Clique no botão "Usar Conta Demo" na página de login para preencher automaticamente.

## 📦 Dependências Principais

```json
{
  "react": "^19.2.0",
  "react-dom": "^19.2.0",
  "react-router-dom": "^7.13.0",
  "apexcharts": "^5.3.6",
  "react-apexcharts": "^1.9.0",
  "bootstrap": "^5.3.8"
}
```

## 🛠️ Ferramentas de Desenvolvimento

- **Vite** - Build tool e dev server
- **ESLint** - Linter de código
- **React Compiler** - Otimização automática

## 💡 Próximos Passos (Funcionalidades Futuras)

- [ ] Integração com API backend
- [ ] Sistema de permissões e roles
- [ ] Mais páginas (Usuários, Produtos, Vendas, etc)
- [ ] Formulários dinâmicos e validação avançada
- [ ] Sistema de notificações
- [ ] Modo escuro/claro (Dark Mode)
- [ ] Exportar relatórios em PDF/Excel
- [ ] Integração com banco de dados real

## 🚨 Troubleshooting

### Erro: "Port X is already in use"
O Vite tentará automaticamente usar a próxima porta disponível. Se quiser usar uma porta específica:

```bash
npm run dev -- --port 3000
```

### Erro: "react-router-dom not found"
Execute novamente a instalação de dependências:

```bash
npm install
```

## 📄 Licença

Este projeto é fornecido como template educacional.

## 👨‍💻 Desenvolvido com ❤️

Sistema Integrado de Gestão Empresarial - SIGE v1.0.0
