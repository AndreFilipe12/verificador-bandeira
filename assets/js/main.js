import { formatCardNumber } from './modules/formatter.js';
import { detectBrand } from './modules/detector.js';
import { luhnCheck } from './modules/luhn.js';

document.addEventListener('DOMContentLoaded', () => {
    const cardInput = document.getElementById('cardNumber');
    const brandLogo = document.getElementById('brandLogo');
    const brandName = document.getElementById('brandName');
    const luhnStatus = document.getElementById('luhnStatus');

    // Função que atualiza a interface com base no número atual
    function updateDisplay() {
        const rawNumber = cardInput.value.replace(/\s/g, '');
        
        if (!rawNumber) {
            brandName.textContent = 'Digite um número';
            brandLogo.style.display = 'none';
            luhnStatus.innerHTML = '';
            return;
        }

        // Detectar bandeira
        const brand = detectBrand(rawNumber);
        if (brand) {
            brandName.textContent = `Bandeira: ${brand.name}`;
            brandLogo.src = brand.logo;
            brandLogo.alt = `Logo ${brand.name}`;
            brandLogo.style.display = 'inline-block';
        } else {
            brandName.textContent = 'Bandeira não identificada';
            brandLogo.style.display = 'none';
        }

        // Validar com Luhn
        const isValid = luhnCheck(rawNumber);
        luhnStatus.innerHTML = isValid
            ? '<span class="valid">✅ Número válido</span>'
            : '<span class="invalid">❌ Número inválido</span>';
    }

    // Formatação automática + atualização em tempo real
    cardInput.addEventListener('input', (e) => {
        formatCardNumber(cardInput);
        updateDisplay();
    });

    // Atualiza também ao perder o foco (para garantir que o número final seja avaliado)
    cardInput.addEventListener('blur', updateDisplay);
});