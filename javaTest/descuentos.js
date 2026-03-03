
let precios = [100000, 80000, 50000];
let cupon = "DESC20";
let envio = 20000;

let subtotal = 0;
for (let i = 0; i < precios.length; i++) {
  subtotal += precios[i];
}

let descuento = 0;
if (cupon === "DESC10") {
  descuento = subtotal * 0.10;
} else if (cupon === "DESC20" && subtotal >= 200000) {
  descuento = subtotal * 0.20;
} else if (cupon === "FREESHIP") {
  envio = 0;
} 

let base = subtotal - descuento;
let iva = Math.round(base * 0.19);
let total = base + iva + envio;

console.log("Subtotal:", subtotal);
console.log("Descuento:", descuento);
console.log("Base antes de IVA:", base);
console.log("IVA (19%):", iva);
console.log("Envío:", envio);
console.log("Total a pagar:", total);