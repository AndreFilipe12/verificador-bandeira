import { brands } from './brands.js';

export function detectBrand(cardNumber) {
    for (const brand of brands) {
        if (brand.pattern.test(cardNumber)) {
            return brand;
        }
    }
    return null;
}