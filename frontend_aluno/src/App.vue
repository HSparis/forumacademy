<template>
  <div class="login-container">
    <div class="login-card">
      <!-- 📘 Cabeçalho do Card de Login -->
      <div class="login-header">
        <h2>フォーラム情報アカデミー</h2>
        <p>学生ポータル</p>
      </div>

      <!-- 📝 Formulário de Entrada -->
      <form @submit.prevent="handleLogin">
        <!-- Campo: Usuário -->
        <div class="input-group">
          <label for="username">ユーザー名</label>
          <input 
            type="text" 
            id="username" 
            v-model="username" 
            placeholder="ユーザー名を入力してください" 
            required
          />
        </div>

        <!-- Campo: Senha -->
        <div class="input-group">
          <label for="password">パスワード</label>
          <input 
            type="password" 
            id="password" 
            v-model="password" 
            placeholder="パスワードを入力してください" 
            required
          />
        </div>

        <!-- Botão de Enviar -->
        <button type="submit" class="btn-login">ログイン</button>
      </form>
    </div>
  </div>
</template>

<script setup>
import { ref } from 'vue'

// 💡 O que é 'ref'? 
// No Vue, 'ref' cria uma variável "reativa". 
// Isso significa que tudo o que o aluno digitar no input vai atualizar essa variável automaticamente no JavaScript em tempo real!
const username = ref('')
const password = ref('')

// Função disparada ao clicar no botão "ログイン"
const handleLogin = () => {
  // Por enquanto, apenas um alerta nativo para testar se a lógica responde
  alert(`ログイン試行: ${username.value}`)
}
</script>

<style scoped>
.login-container {
  display: flex;
  justify-content: center;
  align-items: center;
  min-height: 100vh;
  background-color: #f8fafc; /* Fundo claro e moderno */
  font-family: "Helvetica Neue", Arial, "Hiragino Kaku Gothic ProN", Meiryo, sans-serif;
}

.login-card {
  background: #ffffff;
  padding: 40px;
  border-radius: 12px;
  box-shadow: 0 10px 25px rgba(0, 0, 0, 0.05); /* Sombra suave */
  width: 100%;
  max-width: 400px;
}

.login-header {
  text-align: center;
  margin-bottom: 35px;
}

.login-header h2 {
  color: #008494; 
  margin: 0 0 8px 0;
  font-size: 22px;
  font-weight: 700;
}

.login-header p {
  color: #64748b;
  margin: 0;
  font-size: 14px;
}

.input-group {
  margin-bottom: 24px;
  text-align: left;
}

.input-group label {
  display: block;
  margin-bottom: 8px;
  color: #1e293b;
  font-size: 13px;
  font-weight: 600;
}

.input-group input {
  width: 100%;
  padding: 12px 16px;
  border: 1px solid #cbd5e1;
  border-radius: 6px;
  box-sizing: border-box;
  font-size: 14px;
  background-color: #fdfdfd;
  transition: all 0.2s ease;
}

.input-group input:focus {
  border-color: #008494;
  background-color: #ffffff;
  box-shadow: 0 0 0 3px rgba(0, 132, 148, 0.1);
  outline: none;
}

.btn-login {
  width: 100%;
  padding: 14px;
  background-color: #008494;
  color: #ffffff;
  border: none;
  border-radius: 6px;
  font-size: 15px;
  font-weight: 600;
  cursor: pointer;
  transition: background-color 0.2s ease;
}

.btn-login:hover {
  background-color: #006b78;
}
</style>