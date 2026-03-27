# 💳 Verificador de Bandeira de Cartão

Uma ferramenta simples e eficiente para identificar a bandeira de um cartão de crédito/débito e validar o número utilizando o algoritmo de Luhn. A detecção ocorre **em tempo real**, à medida que o usuário digita o número.

---

## ✨ Funcionalidades

- 🔍 **Detecção automática** das principais bandeiras:
  - Visa, Mastercard, American Express, Discover, Elo, Hipercard, Diners Club
- ✅ **Validação pelo algoritmo de Luhn** (checagem de integridade do número)
- ⚡ **Resultados em tempo real** – sem necessidade de botão
- 🖼️ Exibição do **logotipo** da bandeira correspondente
- 📝 **Formatação automática** do número com espaços a cada 4 dígitos
- 🧩 **Código modular** (JavaScript ES6) para fácil manutenção

---

## 🛠️ Tecnologias Utilizadas

- **HTML5** – estrutura da página
- **CSS3** – estilização e design responsivo
- **JavaScript (ES6)** – lógica de detecção, validação e manipulação do DOM
- **Módulos ES** – organização do código em arquivos separados

---

## 🚀 Como Executar

Como o projeto utiliza **módulos JavaScript**, você **não pode abrir o arquivo `index.html` diretamente no navegador** (ocorrerá erro de CORS). É necessário servir os arquivos através de um servidor local.

### Opções:

1. **Com Live Server (VS Code)**  
   Instale a extensão "Live Server" e clique em "Go Live" no arquivo `index.html`.

2. **Com Node.js**  
   Execute no terminal:  
   ```bash
   npx serve .

## 📋 Números para Teste

| Bandeira          | Número de Exemplo          | Resultado          |
|-------------------|----------------------------|--------------------|
| Visa              | `4111111111111111`         | Válido + Logo Visa |
| Mastercard        | `5555555555554444`         | Válido + Logo Mastercard |
| American Express  | `378282246310005`          | Válido + Logo Amex |
| Discover          | `6011111111111117`         | Válido + Logo Discover |
| Elo               | `4011781234567890`         | Válido + Logo Elo |
| Hipercard         | `6062821234567890`         | Válido + Logo Hipercard |
| Diners Club       | `30569309025904`           | Válido + Logo Diners |
| Inválido (teste)  | `1234567890123456`         | Inválido + bandeira não identificada |