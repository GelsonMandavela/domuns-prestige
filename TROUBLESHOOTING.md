# 🚀 Comandos e Troubleshooting

## 📋 Comandos Úteis

### Desenvolvimento

```bash
# Iniciar servidor de desenvolvimento
npm run dev

# Parar o servidor (Ctrl + C no terminal)
Ctrl + C

# Instalar novas dependências
npm install nome-do-pacote

# Remover dependência
npm uninstall nome-do-pacote

# Ver versão do Node e npm
node --version
npm --version
```

### Build e Produção

```bash
# Build otimizado para produção
npm run build

# Visualizar build localmente
npm run preview

# Lint do código (verificar erros)
npm run lint
```

### Limpeza

```bash
# Limpar cache do npm
npm cache clean --force

# Reinstalar todas as dependências
rm -rf node_modules
npm install

# Remover arquivo de lock (Windows)
del package-lock.json
npm install
```

---

## 🔧 Troubleshooting

### ❌ Erro: "Port X is already in use"

**Problema**: Porta está ocupada por outro processo

**Solução 1**: Vite tenta automaticamente próxima porta
```bash
npm run dev  # Tenta 5173, 5174, 5175, etc
```

**Solução 2**: Usar porta específica
```bash
npm run dev -- --port 3000
```

**Solução 3**: Matar processo na porta
Windows:
```bash
netstat -ano | findstr :5173
taskkill /PID [PID] /F
```

Linux/Mac:
```bash
lsof -ti:5173 | xargs kill -9
```

---

### ❌ Erro: "react-router-dom not found"

**Problema**: Dependência não instalada

**Solução**:
```bash
npm install react-router-dom
```

---

### ❌ Erro: "Module not found"

**Problema**: Arquivo ou módulo não encontrado

**Causas Comuns**:
1. Caminho errado
2. Extensão faltante (.jsx, .js)
3. Arquivo não existe

**Solução**:
```bash
# Verificar se arquivo existe
ls src/components/  # Linux/Mac
dir src/components/  # Windows

# Corrigir importação
// ❌ Errado
import Component from '../components/Component'

// ✅ Certo
import Component from '../components/Component.jsx'
```

---

### ❌ Erro: "Cannot find module 'bootstrap'"

**Problema**: Bootstrap não instalado

**Solução**:
```bash
npm install bootstrap
```

---

### ❌ Erro: "Cannot find module 'apexcharts'"

**Problema**: ApexCharts não instalado

**Solução**:
```bash
npm install apexcharts react-apexcharts
```

---

### ❌ Erro: "Type: ReferenceError - useAuth is not defined"

**Problema**: Hook não importado

**Solução**:
```javascript
// Adicionar no topo do arquivo
import { useAuth } from '../hooks/useAuth'
```

---

### ❌ Erro: "Cannot read properties of undefined"

**Problema**: Tentando acessar propriedade de undefined

**Solução**:
```javascript
// ❌ Errado
const name = user.name  // Se user é undefined, erro!

// ✅ Certo
const name = user?.name  // Optional chaining
const name = user && user.name  // Conditional check
```

---

### ❌ Erro: "Unexpected token '<'"

**Problema**: Arquivo JSX sendo tratado como JS

**Solução**: 
- Renomear arquivo para `.jsx`
- Verificar extensão no import

```javascript
// ✅ Correto
import MyComponent from './MyComponent.jsx'

// ✅ Sem extensão (se configurado)
import MyComponent from './MyComponent'
```

---

### ❌ Erro: "localStorage is not defined"

**Problema**: Usar localStorage em SSR ou antes de carregar DOM

**Solução**:
```javascript
// ✅ Verificar se existe
if (typeof window !== 'undefined') {
  localStorage.setItem('key', 'value')
}

// ✅ Usar em useEffect
useEffect(() => {
  const data = localStorage.getItem('key')
}, [])
```

---

### ❌ Erro: "Infinite loop in effect"

**Problema**: useEffect sem dependências corretas

**Solução**:
```javascript
// ❌ Errado - cria loop infinito
useEffect(() => {
  setData([...data, item])
})

// ✅ Certo - executa uma vez
useEffect(() => {
  fetchData()
}, [])

// ✅ Certo - executa quando dep muda
useEffect(() => {
  updateData()
}, [userId])
```

---

### ❌ Erro: "Route does not exist"

**Problema**: Rota não configurada

**Solução**: Verificar `src/App.jsx`
```javascript
// Verificar se rota está definida
<Route path="/caminho" element={<Component />} />

// Verificar se componente está importado
import { Component } from './pages/Component'
```

---

### ❌ Erro: "Cannot use Hook outside component"

**Problema**: Hook usado fora de componente React

**Solução**:
```javascript
// ❌ Errado
const { user } = useAuth()  // Fora de componente!

// ✅ Certo
function MyComponent() {
  const { user } = useAuth()  // Dentro de componente
  return <div>{user?.name}</div>
}
```

---

### ❌ Erro: "Props are undefined"

**Problema**: Props não foram passadas ou têm nome errado

**Solução**:
```javascript
// Componente
function MyBox(props) {
  console.log(props)  // Ver o que veio
}

// Ou com destructuring
function MyBox({ title, value }) {
  console.log(title, value)
}

// Uso
<MyBox title="Título" value="Valor" />
```

---

### ❌ Erro: "Event listener is attached multiple times"

**Problema**: Listener adicionado sem cleanup

**Solução**:
```javascript
useEffect(() => {
  const handleResize = () => {
    // ...
  }

  window.addEventListener('resize', handleResize)

  // Cleanup
  return () => {
    window.removeEventListener('resize', handleResize)
  }
}, [])
```

---

### ❌ Página em branco

**Causas comuns**:
1. Erro no console (abrir DevTools)
2. Componente não renderizando
3. CSS não carregando

**Solução**:
```bash
# 1. Abrir DevTools (F12)
# 2. Ver aba Console para erros
# 3. Ver aba Network para falhas

# 4. Se arquivo CSS não carrega:
# Verificar caminho em import
import './styles/MyStyle.css'

# 5. Se componente não aparece:
# Verificar se está no DOM
<div id="root"></div>  <!-- Deve existir em HTML -->

# 6. Se dados não aparecem:
# Usar React DevTools (extensão do navegador)
# Verificar state e props
```

---

### ❌ Aplicação lenta

**Causas**:
1. Componentes desnecessários re-renderizando
2. Gráficos pesados
3. Imagens não otimizadas
4. Muitas requisições

**Soluções**:
```javascript
// 1. Usar React.memo para evitar re-render
const MemoComponent = React.memo(MyComponent)

// 2. Usar useMemo para cálculos pesados
const expensiveValue = useMemo(() => {
  return complexCalculation()
}, [dependency])

// 3. Usar useCallback para funções
const memoizedCallback = useCallback(() => {
  // ...
}, [dependency])

// 4. Lazy loading de componentes
const Dashboard = lazy(() => import('./Dashboard'))
```

---

### ❌ Autenticação não funciona

**Verificar**:
```javascript
// 1. AuthProvider envolve toda a app?
<AuthProvider>
  <BrowserRouter>
    <Routes>...</Routes>
  </BrowserRouter>
</AuthProvider>

// 2. useAuth está sendo importado?
import { useAuth } from '../hooks/useAuth'

// 3. ProtectedRoute está funcionando?
<Route
  path="/protected"
  element={
    <ProtectedRoute>
      <Component />
    </ProtectedRoute>
  }
/>

// 4. localStorage está salvando dados?
// Abrir DevTools > Application > Local Storage
```

---

### ❌ Gráficos não aparecem

**Verificar**:
```bash
# 1. ApexCharts está instalado?
npm list apexcharts react-apexcharts

# 2. Componente está importado?
import { LineChart } from '../components/charts/LineChart'

# 3. Props estão corretos?
<LineChart 
  title="Título"
  series={[{ name: 'A', data: [1,2,3] }]}
  categories={['Jan', 'Feb', 'Mar']}
/>

# 4. Ver console para erros
# Abrir DevTools (F12) > Console
```

---

### ❌ Estilos não aplicam

**Soluções**:
```javascript
// 1. Verificar se CSS está importado
import './styles/MyStyle.css'

// 2. Usar className (não class)
<div className="minha-classe">  {/* ✅ Correto */}
<div class="minha-classe">      {/* ❌ Errado */}

// 3. Specificity CSS
// Se style não aplica, aumentar specificity
.meu-elemento { color: blue !important; }

// 4. Limpar cache do navegador
// Ctrl + Shift + Delete (ou Cmd + Shift + Delete no Mac)

// 5. Inline styles funcionam
<div style={{ color: 'blue', fontSize: '16px' }}>
  Conteúdo
</div>
```

---

## 📊 Performance Tips

### Otimizar Gráficos
```javascript
// Não renderizar todos ao mesmo tempo
const [visibleCharts, setVisibleCharts] = useState({
  chart1: true,
  chart2: false
})

// Usar virtualization para listas longas
// npm install react-window
```

### Otimizar Bundle
```bash
# Ver tamanho do build
npm run build

# Analisar bundle
npm install --save-dev rollup-plugin-visualizer

# Build stats
npm run build -- --stats
```

---

## 🐛 Debug com DevTools

### React DevTools
```
1. Instalar extensão: React Developer Tools
2. Abrir DevTools (F12)
3. Aba "Components"
4. Ver componentes, props e state
```

### Chrome DevTools
```
1. Pressionar F12
2. Aba "Console" - ver erros
3. Aba "Network" - ver requisições
4. Aba "Application" - localStorage
5. Aba "Performance" - medir velocidade
```

---

## 📚 Recursos Úteis

**Oficiais**:
- React: https://react.dev
- React Router: https://reactrouter.com
- Bootstrap: https://getbootstrap.com
- ApexCharts: https://apexcharts.com

**Ferramentas**:
- CodePen: https://codepen.io (testar código)
- JSONPlaceholder: https://jsonplaceholder.typicode.com (API fake)
- MDN: https://developer.mozilla.org (referência)

**Community**:
- Stack Overflow: https://stackoverflow.com
- Reddit r/reactjs: https://reddit.com/r/reactjs
- GitHub Discussions: https://github.com

---

## ✅ Checklist de Debug

- [ ] Erro no console? (F12 > Console)
- [ ] Arquivo importado corretamente?
- [ ] Extensão .jsx no arquivo?
- [ ] Props são passadas?
- [ ] State está sendo atualizado?
- [ ] Dependências de hook corretas?
- [ ] CSS está aplicado?
- [ ] localStorage tem dados?
- [ ] API retorna dados?
- [ ] Autenticação ativa?

---

## 🎉 Pronto!

Agora você tem todas as soluções para troubleshooting básico! 

Se o problema persistir:
1. Verificar console do navegador (F12)
2. Verificar terminal (erros do Vite)
3. Buscar mensagem de erro no Google
4. Consultar documentação oficial
5. Perguntar na comunidade

**Boa sorte! 🚀**
