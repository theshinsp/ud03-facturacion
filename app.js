"use strict";
// =============================================================================
// app.js · UD03 · Proyecto de facturación
// Ámbito: Gimnasio.
// =============================================================================

// Funciones de pintado que se dan hechas (ver ui.js).
import { pintarFicha, pintarTabla, mostrarEstado } from "./ui.js";

// Prueba de carga: si ves este mensaje en la consola, el script está enlazado.
console.log("app.js cargado correctamente");
mostrarEstado("app.js cargado correctamente");


const configuracion = Object.freeze({
  iva: 0.21,
  moneda: "€"
});
// Pongo el %iva que me dice el ejercicio y la unidad de la moneda.

// Datos del emisor con propiedades abreviadas: la clave coincide con la variable.
const nombre = "JS-fitness";
const cif = "J12345678";
const ciudad = "Sevilla";
const gimnasio = { nombre, cif, ciudad };

const recibo = {
  numero: "F-2026-0001",
  fecha: "2026-12-02",
  cliente: {
    nombre: "Benito Camela",
    nif: "12345678Z",
    email: "benito@camela.ahora"

  },
  socio: {
    numeroSocio: 1000,
    tarifa: "completa"
  },
  gimnasio,
  concepto: "Cuota mensual",
  meses: 6,
  precioMensual: 36.99,
  pagada: false
};


// Consultar propiedades: con punto o con corchetes.
console.log(recibo.numero);            // F-2026-0001
console.log(recibo["precioMensual"]); // 35
console.log(recibo.cliente.email);     // lucia@example.com (objeto anidado)

// Con corchetes, el nombre de la propiedad puede estar en una variable.
const campo = "meses";
console.log(recibo[campo]); // 2
console.log(recibo.campo);  // undefined: busca una propiedad llamada "campo"

// Modificar, añadir y eliminar propiedades.
// const impide reasignar la variable, no cambiar el objeto.
recibo.meses = 3;                      // Modifica
recibo.formaPago = "Tarjeta";             // Añade
recibo.notaInterna = "Revisar el pago siempre";  // Añade...
delete recibo.notaInterna;                // ...y elimina

// configuracion.iva = 0.10; // TypeError: el objeto está congelado.

// Mostrar la ficha en la página (#ficha-principal).
const importe = recibo.meses * recibo.precioMensual;

pintarFicha("#ficha-principal", `Recibo de cuota ${recibo.numero}`, {
  Fecha: recibo.fecha,
  Cliente: recibo.cliente.nombre,
  NIF: recibo.cliente.nif,
  Email: recibo.cliente.email,
  Socio: recibo.socio.numeroSocio,
  Concepto: recibo.concepto,
  Meses: recibo.meses,
  "Precio unitario": `${recibo.precioMensual} ${configuracion.moneda}`, // Clave con espacio: va entre comillas
  Importe: `${importe} ${configuracion.moneda}`
});

// -----------------------------------------------------------------------------
// 1.2 · Referencias y copia
// Reto: crear la factura F-2026-0002 para el mismo cliente a partir de la
// primera, sin modificar la original, y mostrarla en #oferta.
// -----------------------------------------------------------------------------

const alias = recibo; //  alias apunta al mismo objeto que recibo
console.log(alias === recibo); // true

//  La copia superficial crea otro objeto exterior, pero comparte los anidados.
const copiaSuperficial = { ...recibo, numero: "F-2026-0002" };
console.log(copiaSuperficial === recibo);                 // false: objetos distintos
console.log(copiaSuperficial.cliente === recibo.cliente); // true: ¡el cliente es compartido!

//  structuredClone() copia también los objetos anidados.
const duplicado = structuredClone(recibo);
duplicado.numero = "F-2026-0002";
duplicado.meses = 1;
duplicado.cliente.email = "lucia.martin@example.com";
duplicado.socio.tarifa = "mañanas";

console.log(recibo.cliente.email);   // lucia@example.com: la original no cambia
console.log(duplicado.cliente.email); // lucia.martin@example.com

// Mostrar el duplicado en la página (#oferta).
pintarFicha("#oferta", `Recibo ${duplicado.numero}`, {
  Cliente: duplicado.cliente.nombre,
  Email: duplicado.cliente.email,
  Concepto: duplicado.concepto,
  Tarifa: duplicado.socio.tarifa,
  Meses: duplicado.meses,
  Importe: `${duplicado.meses * duplicado.precioMensual} ${configuracion.moneda}`
});

// -----------------------------------------------------------------------------
// 1.3 · Métodos y this
// Reto: calcular la base, el IVA y el total con métodos y conectar el botón
// «Recalcular total» sin que el método pierda su objeto.
// En mi caso es Gimansio, y factura sería recibo.
// -----------------------------------------------------------------------------

const operaciones = {
  calcularBase() {
    return this.meses * this.precioMensual;
  },
  calcularIva() {
    const baseConDescuento = this.calcularBase() - this.calcularDescuento();
    return baseConDescuento * configuracion.iva;
  },
  calcularDescuento() {
    return this.socio.tarifa === "mañanas" ? this.calcularBase() * 0.10 : 0;
  },
  calcularTotal() {
    if(this.socio.tarifa === "mañanas"){
      return this.calcularBase() * 0.90 + this.calcularIva(); // Ya le aplico el descuento al calcular base
    }
    return this.calcularBase() + this.calcularIva();
  }
};

// Asignamos las MISMAS funciones a los dos recibos.
// Se añaden después de duplicar porque structuredClone() no copia funciones.
recibo.calcularBase = operaciones.calcularBase;
recibo.calcularIva = operaciones.calcularIva;
recibo.calcularTotal = operaciones.calcularTotal;
recibo.calcularDescuento = operaciones.calcularDescuento;

duplicado.calcularBase = operaciones.calcularBase;
duplicado.calcularIva = operaciones.calcularIva;
duplicado.calcularTotal = operaciones.calcularTotal;
duplicado.calcularDescuento = operaciones.calcularDescuento;

console.log(recibo.calcularBase()); // 110.97: this es recibo (3 x 36.99)
console.log(duplicado.calcularBase()); // 36.99: this es duplicado (1 x 36.99)

// Pintar las dos fichas. Lo agrupamos en una función para repetirlo al pulsar el botón.
function pintarFacturas() {
  pintarFicha("#ficha-principal", `Recibo ${recibo.numero}`, {
    Fecha: recibo.fecha,
    Cliente: recibo.cliente.nombre,
    NIF: recibo.cliente.nif,
    Email: recibo.cliente.email,
    Socio: recibo.socio.numeroSocio,
    Concepto: recibo.concepto,
    Meses: recibo.meses,
    "Precio unitario": `${recibo.precioMensual} ${configuracion.moneda}`,
    Base: `${recibo.calcularBase()} ${configuracion.moneda}`,
    IVA: `${recibo.calcularIva()} ${configuracion.moneda}`,
    Descuento: `${recibo.calcularDescuento()} ${configuracion.moneda}`,
    Total: `${recibo.calcularTotal()} ${configuracion.moneda}`
  });

  pintarFicha("#oferta", `Recibo ${duplicado.numero}`, {
    Cliente: duplicado.cliente.nombre,
    Email: duplicado.cliente.email,
    Concepto: duplicado.concepto,
    Tarifa: duplicado.socio.tarifa,
    Meses: duplicado.meses,
    Base: `${duplicado.calcularBase()} ${configuracion.moneda}`,
    Descuento: `${duplicado.calcularDescuento()} ${configuracion.moneda}`,
    IVA: `${duplicado.calcularIva()} ${configuracion.moneda}`,
    Total: `${duplicado.calcularTotal()} ${configuracion.moneda}`
  });
}


pintarFacturas();

// Botón «Recalcular total»: añade un mes y vuelve a calcular.
const botonRecalcular = document.querySelector("#recalcular");

// No funciona de estas maneras:
// botonRecalcular.addEventListener("click", recibo.calcularTotal);
//    El navegador llama a la función con this = el botón, que no tiene calcularBase():
//    TypeError: this.calcularBase is not a function.

// La función flecha mantiene la llamada recibo.calcularTotal(): this es recibo.
botonRecalcular.addEventListener("click", () => {
  recibo.meses += 1;
  pintarFacturas();
  mostrarEstado(`Total recalculado: ${recibo.calcularTotal()} ${configuracion.moneda}`);
});
