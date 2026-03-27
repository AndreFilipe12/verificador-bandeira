export const brands = [
    {
        name: "Visa",
        pattern: /^4[0-9]{12}(?:[0-9]{3})?$/,
        logo: "assets/logos/visa.png"
    },
    {
        name: "Mastercard",
        pattern: /^(5[1-5][0-9]{14}|2(22[1-9][0-9]{12}|2[3-9][0-9]{13}|[3-6][0-9]{14}|7[0-1][0-9]{13}|720[0-9]{12}))$/,
        logo: "assets/logos/mastercard.png"
    },
    {
        name: "American Express",
        pattern: /^3[47][0-9]{13}$/,
        logo: "assets/logos/american-express.png"   
    },
    {
        name: "Discover",
        pattern: /^(6011|65[0-9]{14}|64[4-9][0-9]{13}|62212[6-9][0-9]{10}|6221[3-9][0-9]{11}|622[2-8][0-9]{12}|6229[0-1][0-9]{11}|62292[0-5][0-9]{10})$/,
        logo: "assets/logos/discover.png"
    },
    {
        name: "Elo",
        pattern: /^(401178|401179|431274|438935|451416|457393|457631|457632|504175|506699|5067[0-4][0-9]|5067[5-8][0-9]|509[0-9]{3}|627780|636297|636368|650031|650033|650035|650037|650039|6504[0-9]{3}|6505[0-9]{3}|6506[0-9]{3}|6507[0-9]{3}|6508[0-9]{3}|6509[0-9]{3}|6516[0-9]{3}|6550[0-9]{3})[0-9]{10,12}$/,
        logo: "assets/logos/elo.png"
    },
    {
        name: "Hipercard",
        pattern: /^(606282|637095|637568|637599|637609|637612)[0-9]{10}$/,
        logo: "assets/logos/hipercard.png"
    },
    {
        name: "Diners Club",
        pattern: /^3(?:0[0-5]|[68][0-9])[0-9]{11}$/,
        logo: "assets/logos/diners-club.png"        
    }
];