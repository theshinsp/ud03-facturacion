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
const gimnasio = { nombre,  cif, ciudad};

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

const alias = recibo; // ❌ alias apunta al mismo objeto que recibo
console.log(alias === recibo); // true

// ❌ La copia superficial crea otro objeto exterior, pero comparte los anidados.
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