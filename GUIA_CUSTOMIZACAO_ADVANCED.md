# Guia de Customização - Sistema de Inatividade

## ⏱️ Alterar Tempo de Lockscreen

### Padrão Atual: 10 minutos

Para mudar para um tempo diferente:

#### **Opção 1: Arquivo App.jsx**

Abra `src/App.jsx` e procure pela linha:

```javascript
setTimeout(() => {
  setIsLocked(true)
}, 10 * 60 * 1000) // 10 minutos
```

**Exemplos de mudanças:**

```javascript
// Para 5 minutos:
}, 5 * 60 * 1000)

// Para 15 minutos:
}, 15 * 60 * 1000)

// Para 30 minutos:
}, 30 * 60 * 1000)

// Para 1 hora:
}, 60 * 60 * 1000)

// Para 2 minutos (teste):
}, 2 * 60 * 1000)
```

## 🎨 Customizar Cores do Login

### Arquivo: `src/styles/LoginPageAdminLTE.css`

#### Gradiente Principal
Procure por:
```css
.login-page {
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
}
```

**Exemplos de gradientes:**

```css
/* Azul → Ciano */
background: linear-gradient(135deg, #0d6efd 0%, #0dcaf0 100%);

/* Verde → Turquesa */
background: linear-gradient(135deg, #198754 0%, #20c997 100%);

/* Vermelho → Laranja */
background: linear-gradient(135deg, #dc3545 0%, #fd7e14 100%);

/* Roxo → Rosa */
background: linear-gradient(135deg, #6f42c1 0%, #e83e8c 100%);

/* Moderno (Azul Marinho → Azul) */
background: linear-gradient(135deg, #001f3f 0%, #0074d9 100%);
```

#### Cor dos Botões
Procure por:
```css
.btn-primary {
  background-color: #667eea;
  border-color: #667eea;
}

.btn-primary:hover {
  background-color: #5568d3;
  border-color: #5568d3;
}
```

## 🖼️ Customizar Logo/Branding

### No LoginPageAdminLTE.jsx

Procure por:
```jsx
<div className="login-logo text-center mb-4">
  <a href="/" className="text-decoration-none">
    <b className="text-primary">SIGE</b>
    <span className="text-dark">Pro</span>
  </a>
</div>
```

**Modificar para:**
```jsx
<div className="login-logo text-center mb-4">
  <a href="/" className="text-decoration-none">
    <b className="text-primary">Seu Logo</b>
    <span className="text-dark">Aqui</span>
  </a>
</div>
```

Ou usar uma imagem:
```jsx
<div className="login-logo text-center mb-4">
  <a href="/" className="text-decoration-none">
    <img src="/seu-logo.png" alt="Logo" style={{ maxWidth: '200px' }} />
  </a>
</div>
```

## 🔐 Alterar Senha do Lockscreen

### No App.jsx (Método Seguro - TODO)

Atualmente a senha é verificada no LockscreenPage.jsx:

```jsx
if (password === '123456') {
  // Desbloquear
}
```

**Para mudar:**
```jsx
if (password === 'sua-nova-senha') {
  // Desbloquear
}
```

**⚠️ IMPORTANTE**: Em produção, a verificação deve ser feita no backend!

## 🎭 Customizar Avatar no Lockscreen

### No LockscreenPage.jsx

Procure por:
```jsx
const userInitials = 'GM' // Iniciais do usuário
const userName = 'Gelson Mandavela'
```

**Para adicionar avatar de foto:**
```jsx
<div className="lockscreen-avatar">
  <img 
    src="/path/to/user-avatar.jpg" 
    alt="User" 
    className="avatar-img"
    style={{
      width: '80px',
      height: '80px',
      borderRadius: '50%',
      objectFit: 'cover'
    }}
  />
</div>
```

## 📝 Customizar Mensagens

### Mensagem de Inatividade

No LockscreenPage.jsx:
```jsx
<p className="text-muted">
  <i className="bi bi-clock me-2"></i>
  Sua sessão expirou por inatividade
</p>
```

Pode ser mudado para:
```jsx
<p className="text-muted">
  <i className="bi bi-clock me-2"></i>
  Sua sessão foi bloqueada por segurança
</p>
```

## 📱 Customizar Responsividade

### Para telas muito pequenas

No `src/styles/LoginPageAdminLTE.css`, procure por:

```css
@media (max-width: 480px) {
  .login-box {
    width: 100%;
    padding: 20px;
  }
}
```

Pode aumentar o padding ou mudar o breakpoint.

## 🔔 Adicionar Notificação antes do Lock

Se quiser avisar o usuário que vai ser bloqueado em 1 minuto:

**Modificar App.jsx:**

```javascript
// Adicionar segundo timeout para aviso
const warningTimeout = setTimeout(() => {
  // Mostrar notificação de aviso
  console.warn('Você será bloqueado em 1 minuto por inatividade')
  // Aqui você pode mostrar um toast/modal
}, (timeoutMinutes - 1) * 60 * 1000)
```

## 🌙 Tema Dark

Para adicionar um tema escuro, crie um novo arquivo CSS:

```css
/* src/styles/DarkTheme.css */
.dark-theme {
  --primary: #667eea;
  --bg: #1a1a1a;
  --text: #ffffff;
}

.dark-theme .login-page {
  background-color: var(--bg);
}
```

## ✨ Efeitos Especiais

### Animação de Entrada

No `Lockscreen.css`, adicione:

```css
@keyframes slideInUp {
  from {
    opacity: 0;
    transform: translateY(30px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
}

.lockscreen-content {
  animation: slideInUp 0.5s ease-out;
}
```

### Blur Background

```css
.lockscreen-overlay {
  backdrop-filter: blur(10px);
  background: rgba(0, 0, 0, 0.3);
}
```

## 🧪 Teste Local

Para testar a inatividade com tempo reduzido:

1. Mude no App.jsx para 2 minutos:
```javascript
}, 2 * 60 * 1000)
```

2. Recarregue a página
3. Fique inativo por 2 minutos
4. Lockscreen aparecerá automaticamente

## 📚 Mais Recursos

- [Bootstrap 5 Utilities](https://getbootstrap.com/docs/5.0/utilities/spacing/)
- [CSS Gradients](https://developer.mozilla.org/en-US/docs/Web/CSS/gradient)
- [Bootstrap Icons](https://icons.getbootstrap.com/)

---

**Última atualização**: 10 de Fevereiro de 2026
