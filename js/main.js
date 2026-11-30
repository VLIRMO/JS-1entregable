console.log("Viora Sunglasses - Sistema de Gestión de anteojos y Ventas");
const nombreUsuario = prompt("¡Hola! Ingresa tu nombre para comenzar:");
const claveSecreta = "js123";
let total = 0;
const pesoArg = 1.58;

class anteojo {
  static codigoBarra = 0;
  constructor(modelo, material, precio, stock, talla, color, cristal, forma) {
    this.id = ++anteojo.codigoBarra;
    this.modelo = modelo;
    this.material = material;
    this.precio = precio;
    this.stock = stock;
    this.talla = talla;
    this.color = color;
    this.cristal = cristal;
    this.forma = forma;
  }
  enPesosArg = () => {
    this.precio = this.precio * pesoArg;
    console.log(`El precio de ${this.material} en pesos Argentinos es: $${this.precio}`);
  };
}

const anteojo1 = new anteojo("Astro", "Acetato", 25000, 10, "M", "Negro", "Estandar", "Ovalado");
const anteojo2 = new anteojo("Styles", "Acetato", 40000, 5, "L", "Tortoise", "estandar", "Rectangular");
const anteojo3 = new anteojo("Devon", "Metal", 60000, 8, "42", "Blanco", "Polarizado", "Ovalado");
const listaAnteojos = [anteojo1, anteojo2, anteojo3];

function mostrarListaAnteojos(listaAnteojos) {
  let mostrar = "";
  listaAnteojos.forEach((anteojo) => {
    mostrar = mostrar + anteojo.modelo + ", Stock: " + anteojo.stock + "\n";
  });
  alert(listaAnteojos.length + " Anteojos disponibles: \n" + mostrar);
}

const cargarAnteojo = (listaAnteojos) => {
  const modelo = prompt("Ingresa el nombre del modelo del anteojo:");
  const material = prompt("Ingresa el material de anteojo:");
  const precio = parseFloat(prompt("Ingresa el precio del anteojo:"));
  const stock = parseInt(prompt("Ingresa la cantidad en stock:"));
  const talla = prompt("Ingresa la talla del anteojo:");
  const color = prompt("Ingresa el color del anteojo:");
  const cristal = prompt("Ingresa el tipo de cristal del anteojo:");
  const forma = prompt("Ingresa la forma del anteojo:");
  const nuevoAnteojo = new anteojo(modelo, material, precio, stock, talla, color, cristal, forma);
  const ubicacion = Number(prompt("¿Dónde deseas agregarlo? | 1 - Al inicio | 2 - Al final | 3 - En una posición específica"));

  switch (ubicacion) {
    case 1:
      listaAnteojos.unshift(nuevoAnteojo);
      break;
    case 2:
      listaAnteojos.push(nuevoAnteojo);
      break;
    case 3:
      insertarEnPosicion(listaAnteojos, nuevoAnteojo);
      break;
  }

  alert(
    "anteojo cargado:\nID: " + nuevoAnteojo.id +
    "\nModelo: " + nuevoAnteojo.modelo +
    "\nMaterial: " + nuevoAnteojo.material +
    "\nPrecio: $" + nuevoAnteojo.precio +
    "\nStock: " + nuevoAnteojo.stock +
    "\nTalla: " + nuevoAnteojo.talla +
    "\nColor: " + nuevoAnteojo.color +
    "\nCristal: " + nuevoAnteojo.cristal +
    "\nForma: " + nuevoAnteojo.forma
  );
  alert("Lista de anteojos actualizada ");
};

function insertarEnPosicion(listaAnteojos, nuevoAnteojo) {
  const posicion = Number(prompt("Ingresa la posición (0 a " + listaAnteojos.length + ") donde deseas agregar el anteojo:"));
  const opcionReemplazo = parseInt(prompt("¿Deseas reemplazar el anteojo existente en esa posición? (1- Sí / 2 - NO)"));
  const posicionValida = posicion >= 0 && posicion <= listaAnteojos.length;

  switch (true) {
    case posicionValida && opcionReemplazo === 1:
      listaAnteojos.splice(posicion, 1, nuevoAnteojo);
      break;
    case posicionValida && opcionReemplazo === 2:
      listaAnteojos.splice(posicion, 0, nuevoAnteojo);
      break;
    default:
      alert("Posición inválida. El anteojo se agregará al final.");
      listaAnteojos.push(nuevoAnteojo);
      break;
  }
}

function eliminaranteojo(anteojos) {
  let nombresModelos = "";
  anteojos.forEach((anteojo) => {
    nombresModelos = nombresModelos + anteojo.modelo + "\n";
  });

  const anteojoEliminar = prompt("Escribe el modelo del anteojo a eliminar:\n" + nombresModelos);

  if (anteojoEliminar) {
    const termino = anteojoEliminar.trim().toLowerCase();
    const encontrado = anteojos.find(
      (anteojo) => anteojo.modelo.toLowerCase() === termino
    );

    switch (Boolean(encontrado)) {
      case true: {
        const posicion = anteojos.indexOf(encontrado);
        const eliminado = anteojos.splice(posicion, 1);
        alert("Anteojo eliminado: " + eliminado[0].modelo);

        let actualizada = "";
        anteojos.forEach((anteojo) => {
          actualizada = actualizada + anteojo.modelo + ", ";
        });
        alert("Lista de anteojos actualizada: " + actualizada);
        break;
      }
      case false:
        alert("El anteojo ingresado no se encuentra en la lista.");
        break;
    }
  }
}

function buscaranteojo(anteojos) {
  const anteojoBuscar = prompt("Escribe el modelo del anteojo a buscar:");

  if (!anteojoBuscar) {
    return;
  }

  const termino = anteojoBuscar.trim().toLowerCase();
  const encontrado = anteojos.find(
    (anteojo) => anteojo.modelo.toLowerCase() === termino
  );

  if (encontrado) {
    const posicionBuscar = anteojos.indexOf(encontrado);
    alert("El anteojo " + anteojoBuscar.trim()+ " se encuentra en la posición: " + posicionBuscar);
  } else {
    alert("El anteojo ingresado no se encuentra en la lista.");
  }
}


function gestionarAnteojos(anteojos) {
  const opcionGestion = Number(prompt("¿Qué deseas hacer? | 1 - Agregar anteojo | 2 - Eliminar anteojo | 3 - Buscar anteojo | 4 - Ver lista de anteojos"));

  switch (opcionGestion) {
    case 1:
      cargarAnteojo(anteojos);
      break;
    case 2:
      eliminaranteojo(anteojos);
      break;
    case 3:
      buscaranteojo(anteojos);
      break;
    case 4:
      mostrarListaAnteojos(anteojos);
      break;
    default:
      alert("La opción ingresada no es válida.");
      break;
  }
}

function imprimirDescuento(nombreCliente, precio, descuento, precioFinal) {
  console.log("Datos:");
  console.log("Nombre: " + nombreCliente);
  console.log("Precio: $" + precio);
  console.log("Dcto: $" + descuento);
  console.log("Total: $" + precioFinal);
}

function imprimirVenta(rut, cantidad, totalPagar, subtotal, nombreUsuario, carrito) {
  console.log("Datos de cliente:");
  console.log("Rut: " + rut);
  console.log("anteojos: " + cantidad);
  console.log("El total a pagar es: $" + totalPagar);
  alert("Gracias " + nombreUsuario + ". El total a pagar es: $" + subtotal);
}

function autenticarUsuario(claveSecreta, nombreUsuario) {
  let accesoConcedido = false;

  while (!accesoConcedido) {
    const claveIngresada = prompt("Ingresa la clave para acceder:");

    switch (claveIngresada === claveSecreta) {
      case true:
        accesoConcedido = true;
        alert("¡Bienvenide, " + nombreUsuario + "!");
        break;
      case false:
        alert("Clave incorrecta. Intenta nuevamente.");
        break;
    }
  }

  return accesoConcedido;
}

function obtenerListaCodigos(anteojos) {
  let textoCodigos = "";
  anteojos.forEach((anteojo) => {
    textoCodigos = textoCodigos + anteojo.id + " - " + anteojo.modelo + " (" + anteojo.material + ") - $" + anteojo.precio + "\n";
  });
  return textoCodigos;
}

function obtenerPorcentajeDescuento(cantidadModelos, cantidadMateriales) {
  let porcentaje = 0;
  switch (true) {
    case cantidadModelos >= 2:
      porcentaje = 15;
      break;
    case cantidadMateriales >= 2:
      porcentaje = 10;
      break;
  }
  return porcentaje;
}

const calcularMontoDescuento = (precioOriginal, porcentajeDcto) => {
  return (porcentajeDcto / 100) * precioOriginal;
};

function obtenerPreciosEnPesosArg(anteojos) {
  return anteojos.map((anteojo) => ({
    modelo: anteojo.modelo,
    precioArg: anteojo.precio * pesoArg
  }));
}

function calcularDescuento(nombreUsuario) {
  const seleccion = [];

  while (confirm("¿Agregar anteojos para simular descuento?")) {
    const listaCodigos = obtenerListaCodigos(listaAnteojos);
    const codigoIngresado = parseInt(
      prompt("Escribe el código del anteojo:\n" + listaCodigos)
    );
    const anteojoEncontrado = listaAnteojos.find(
      (anteojo) => anteojo.id === codigoIngresado
    );

    switch (Boolean(anteojoEncontrado)) {
      case true:
        seleccion.push(anteojoEncontrado);
        alert("Agregado: " + anteojoEncontrado.modelo);
        break;
      case false:
        alert("Código de anteojo inválido.");
        break;
    }
  }

  switch (seleccion.length === 0) {
    case true:
      alert("No seleccionaste anteojos para calcular descuento.");
      break;
    case false: {
      let totalOriginal = 0;
      let totalDescuento = 0;

      seleccion.forEach((anteojo) => {
        totalOriginal = totalOriginal + anteojo.precio;

        const mismosModelos = seleccion.filter(
          (prod) => prod.modelo.toLowerCase() === anteojo.modelo.toLowerCase()
        );
        const mismosMateriales = seleccion.filter(
          (prod) => prod.material.toLowerCase() === anteojo.material.toLowerCase()
        );

        const porcentaje = obtenerPorcentajeDescuento(mismosModelos.length, mismosMateriales.length);

        switch (porcentaje > 0) {
          case true:
            totalDescuento = totalDescuento + calcularMontoDescuento(anteojo.precio, porcentaje);
            break;
        }
      });

      const precioFinal = totalOriginal - totalDescuento;
      alert(
        nombreUsuario + ", subtotal: $" + totalOriginal + " | Descuento: $" + totalDescuento + " | Total con descuento: $" + precioFinal
      );
      imprimirDescuento(nombreUsuario, totalOriginal, totalDescuento, precioFinal);
      break;
    }
  }
}

function registrarVenta(listaAnteojos) {
  const rutCliente = prompt("Ingresa RUT del cliente sin puntos ni guión:");
  const carrito = [];
  let cantidadanteojos = 0;
  let subtotal = 0;

  while (confirm("¿Agregar anteojos?")) {
    let listaCodigos = "";
    listaAnteojos.forEach((anteojo) => {
      listaCodigos = listaCodigos + anteojo.id + " - " + anteojo.modelo + " ($" + anteojo.precio + ")\n";
    });

    const codigoIngresado = parseInt(prompt("Escribe el código del anteojo:\n" + listaCodigos));
    const anteojoEncontrado = listaAnteojos.find((anteojo) => anteojo.id === codigoIngresado);

    switch (true) {
      case Boolean(anteojoEncontrado && anteojoEncontrado.stock > 0):
        carrito.push(anteojoEncontrado);
        anteojoEncontrado.stock = anteojoEncontrado.stock - 1;
        cantidadanteojos = carrito.length;
        subtotal = carrito.reduce((acumulador, anteojo) => acumulador + anteojo.precio, 0);
        alert("Anteojo agregado: " + anteojoEncontrado.modelo + ". Subtotal actual: $" + subtotal);
        break;
      case Boolean(anteojoEncontrado && anteojoEncontrado.stock === 0):
        alert("El codigo seleccionado no tiene stock");
        break;
      default:
        alert("Código de anteojo inválido.");
        break;
    }
  }

  imprimirVenta(rutCliente, cantidadanteojos, subtotal, subtotal, nombreUsuario, carrito);
  const preciosConvertidos = obtenerPreciosEnPesosArg(listaAnteojos);
  console.log("Referencia de precios en pesos argentinos:");
  preciosConvertidos.forEach((anteojo) => {
    console.log(anteojo.modelo + ": $" + anteojo.precioArg);});
  }


let acceso = autenticarUsuario(claveSecreta, nombreUsuario);

if (acceso) {
  let opcion = "";
  while (opcion !== "4") {
    opcion = prompt("¿Qué te gustaría hacer? | 1 - Calcular descuento | 2 - Ingresar a caja | 3 - Gestionar anteojos | 4 - Salir del sistema");
    switch (opcion) {
      case "1":
        calcularDescuento(nombreUsuario);
        break;
      case "2":
        registrarVenta(listaAnteojos);
        break;
      case "3":
        gestionarAnteojos(listaAnteojos);
        break;
      case "4":
        alert("¡Gracias por usar el sistema! Hasta luego.");
        break;
      default:
        alert("Opción inválida. Por favor, ingresa una opción válida.");
        break;
    }
  }
} else {
  alert("No se pudo acceder al sistema. Intenta nuevamente más tarde.");
}
