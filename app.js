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