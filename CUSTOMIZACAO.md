# 🎨 Guia de Customização do SIGE

## 📝 Como Personalizar seu Sistema

---

## 1. Alterar Logo e Nome da Empresa

### Na Landing Page
Edite `src/pages/LandingPage.jsx`:

```javascript
<Link className="navbar-brand fw-bold" to="/">
  SEU_NOME_AQUI - Sistema Integrado
</Link>
```

### No Dashboard
Edite `src/components/DashboardNavbar.jsx`:

```javascript
<a className="navbar-brand fw-bold" href="#/">
  <i className="bi bi-speedometer2 me-2"></i>
  SEU_NOME_AQUI Dashboard
</a>
```

---

## 2. Customizar Cores

### Opção 1: Trocar Paleta Global
Edite `src/styles/Dashboard.css` e altere:

```css
.bg-primary {
  background-color: #SEU_COR_HEX !important;
}

.text-primary {
  color: #SEU_COR_HEX !important;
}

.btn-primary {
  background: linear-gradient(135deg, #COR1 0%, #COR2 100%);
}
```

### Opção 2: Por Componente
```javascript
<SmallBox color="success" />  // Verde
<SmallBox color="warning" />  // Amarelo
<SmallBox color="danger" />   // Vermelho
<SmallBox color="info" />     // Ciano
```

---

## 3. Modificar Dados da Landing Page

### Seção de Recursos
Edite `src/pages/LandingPage.jsx`:

```javascript
{
  icon: '📊',
  title: 'Novo Recurso',
  description: 'Nova descrição aqui'
}
```

### Seção de Preços
```javascript
{
  name: 'Seu Plano',
  price: 'R$ 100',
  features: ['Feature 1', 'Feature 2']
}
```

---

## 4. Atualizar Dados do Dashboard

### Modificar KPI Cards
Edite `src/pages/Dashboard.jsx`:

```javascript
<SmallBox
  icon="coin"
  title="Novo KPI"
  value="R$ 99.999"
  color="primary"
/>
```

### Atualizar Dados de Gráficos
```javascript
const [lineChartData] = useState({
  series: [
    {
      name: 'Seus Dados',
      data: [10, 20, 30, 40, 50]
    }
  ]
})
```

### Modificar Tabela
```javascript
{
  id: '#001',
  client: 'Nome Cliente',
  status: 'Completo',
  value: 'R$ 2.500',
  date: '2024-01-15',
  badge: 'success'
}
```

---

## 5. Mudar Ícones

Use ícones do Bootstrap Icons (https://icons.getbootstrap.com/):

```javascript
// Antes
<i className="bi bi-coin"></i>

// Depois
<i className="bi bi-heart"></i>
<i className="bi bi-star"></i>
<i className="bi bi-rocket"></i>
```

**Ícones Populares:**
- `bi-coin` - Moeda
- `bi-graph-up` - Gráfico crescente
- `bi-people` - Pessoas
- `bi-shopping-cart` - Carrinho
- `bi-gear` - Configurações
- `bi-heart` - Coração
- `bi-star` - Estrela
- `bi-rocket` - Foguete

---

## 6. Adicionar Novas Páginas

### Passo 1: Criar Arquivo
`src/pages/MinhaNovaPage.jsx`:

```javascript
import { DashboardNavbar } from '../components/DashboardNavbar'

export function MinhaNovaPage() {
  return (
    <div>
      <DashboardNavbar />
      <div className="container-fluid py-4">
        <h1>Minha Nova Página</h1>
      </div>
    </div>
  )
}
```

### Passo 2: Adicionar Rota
Edite `src/App.jsx`:

```javascript
import { MinhaNovaPage } from './pages/MinhaNovaPage'

<Route
  path="/minha-pagina"
  element={
    <ProtectedRoute>
      <MinhaNovaPage />
    </ProtectedRoute>
  }
/>
```

### Passo 3: Adicionar ao Menu
Se usar sidebar, edite `src/components/DashboardSidebar.jsx`:

```javascript
{ label: 'Minha Página', icon: 'box-seam', link: '/minha-pagina' }
```

---

## 7. Customizar Tema das Cores

### Criar Tema Personalizado
Crie `src/styles/themes.css`:

```css
:root {
  --primary: #0d6efd;
  --success: #198754;
  --warning: #ffc107;
  --danger: #dc3545;
  --info: #0dcaf0;
}

.bg-primary {
  background-color: var(--primary) !important;
}
```

---

## 8. Modificar Textos

### Para Português Brasileiro
Todos os textos já estão em português. Para mudar específicos:

**Landing Page** - `src/pages/LandingPage.jsx`
```javascript
<h1>Seu Título Aqui</h1>
<p>Sua descrição aqui</p>
```

**Login** - `src/pages/LoginPage.jsx`
```javascript
<h2 className="fw-bold mb-2">Seu Texto</h2>
```

**Dashboard** - `src/pages/Dashboard.jsx`
```javascript
<h1 className="h3 fw-bold text-dark">Seu Título</h1>
```

---

## 9. Adicionar Novo Gráfico

### Exemplo: Gráfico Radial
Crie `src/components/charts/RadarChart.jsx`:

```javascript
import Chart from 'react-apexcharts'

export function RadarChart({ title, series, categories }) {
  const options = {
    chart: { type: 'radar' },
    xaxis: { categories },
    colors: ['#0d6efd']
  }

  return (
    <div className="card border-0 shadow-sm">
      <div className="card-header bg-light border-bottom">
        <h5 className="card-title mb-0">{title}</h5>
      </div>
      <div className="card-body">
        <Chart
          options={options}
          series={series}
          type="radar"
          height={350}
        />
      </div>
    </div>
  )
}
```

---

## 10. Integrar com API

### Exemplo: Buscar Dados Reais
Edite `src/pages/Dashboard.jsx`:

```javascript
import { useEffect, useState } from 'react'

export function Dashboard() {
  const [data, setData] = useState(null)

  useEffect(() => {
    // Buscar dados da API
    fetch('https://api.exemplo.com/dados')
      .then(res => res.json())
      .then(data => setData(data))
      .catch(err => console.error(err))
  }, [])

  return (
    <div>
      {data ? (
        <LineChart series={data.sales} />
      ) : (
        <p>Carregando...</p>
      )}
    </div>
  )
}
```

---

## 11. Customizar Formulário de Login

### Validação Melhorada
Edite `src/pages/LoginPage.jsx`:

```javascript
const validateEmail = (email) => {
  const regex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
  return regex.test(email)
}

const handleSubmit = (e) => {
  e.preventDefault()
  
  if (!validateEmail(email)) {
    setError('Email inválido')
    return
  }
  
  if (password.length < 6) {
    setError('Senha deve ter no mínimo 6 caracteres')
    return
  }
  
  // Prosseguir com login
}
```

---

## 12. Adicionar Loading States

### Exemplo em Componente
```javascript
import { useState } from 'react'

export function MeuComponente() {
  const [loading, setLoading] = useState(false)

  const handleClick = async () => {
    setLoading(true)
    try {
      // Fazer requisição
      await fetchData()
    } finally {
      setLoading(false)
    }
  }

  return (
    <button disabled={loading}>
      {loading ? (
        <>
          <span className="spinner-border spinner-border-sm me-2"></span>
          Carregando...
        </>
      ) : (
        'Clique'
      )}
    </button>
  )
}
```

---

## 13. Responsividade Customizada

### Mobile First
Edite CSS para mobile:

```css
@media (max-width: 768px) {
  .dashboard-content {
    padding: 1rem;
  }

  .card {
    margin-bottom: 1rem;
  }
}

@media (max-width: 576px) {
  .display-4 {
    font-size: 1.8rem;
  }

  .table {
    font-size: 0.8rem;
  }
}
```

---

## 14. Dark Mode

### Adicionar Tema Escuro
Crie `src/styles/darkmode.css`:

```css
[data-bs-theme="dark"] {
  --bs-bg-rgb: 33, 37, 41;
  --bs-body-color: #ffffff;
}

body.dark-mode {
  background-color: #1a1a1a;
  color: #ffffff;
}

body.dark-mode .card {
  background-color: #2d2d2d;
  color: #ffffff;
}
```

---

## 15. Dicas e Boas Práticas

### ✅ Faça
- Use componentes reutilizáveis
- Mantenha lógica em custom hooks
- Use Context para estado global
- Valide formulários
- Trate erros apropriadamente
- Documente código complexo

### ❌ Evite
- Colocar lógica complexa no JSX
- Props drilling excessivo
- Estado duplicado
- Deixar código comentado
- Console.log em produção
- Requisições sem tratamento de erro

---

## 🚀 Checklist de Customização

- [ ] Logo e nome da empresa
- [ ] Cores corporativas
- [ ] Textos em português
- [ ] Dados específicos do seu negócio
- [ ] Novos gráficos/componentes
- [ ] Integração com API
- [ ] Validações personalizadas
- [ ] Loading states
- [ ] Error handling
- [ ] Mobile responsiveness

---

## 📞 Recursos Úteis

- **Bootstrap Docs**: https://getbootstrap.com/
- **ApexCharts**: https://apexcharts.com/
- **Bootstrap Icons**: https://icons.getbootstrap.com/
- **React Router**: https://reactrouter.com/
- **React Context**: https://react.dev/learn/passing-data-deeply-with-context

---

Pronto! Agora você pode customizar seu SIGE completamente! 🎉
