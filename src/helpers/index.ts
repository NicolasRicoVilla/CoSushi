export function formatCurrency(quantity:number){
    return new Intl.NumberFormat('es-ES', {
        currency: "EUR",
          style: "currency" 
    }).format(quantity)
}