
/* array del menu*/
const menu = [
  { nombre: 'Bruschetta Clásica',     descripcion: 'Pan tostado con tomate y albahaca fresca',    precio: 4500,  categoria: 'Entrada'      },
  { nombre: 'Tabla de Quesos',         descripcion: 'Selección de quesos importados con mermelada', precio: 7800,  categoria: 'Entrada'      },
  { nombre: 'Lomo al Vino Tinto',      descripcion: 'Lomo de res en reducción de vino tinto',       precio: 15500, categoria: 'Plato Fuerte' },
  { nombre: 'Pasta Carbonara',         descripcion: 'Pasta con tocino, huevo y queso parmesano',    precio: 10200, categoria: 'Plato Fuerte' },
  { nombre: 'Salmón a la Plancha',     descripcion: 'Filete de salmón con vegetales al vapor',      precio: 13800, categoria: 'Plato Fuerte' },
  { nombre: 'Tiramisú',               descripcion: 'Postre italiano con café y mascarpone',          precio: 5200,  categoria: 'Postre'       },
  { nombre: 'Cheesecake de Maracuyá', descripcion: 'Cheesecake cremoso con coulis de maracuyá',    precio: 4800,  categoria: 'Postre'       },
];

/** Array donde se almacenan los objetos de cada reserva registrada */
const reservas = [];


/*menu*/

/**
 * Se llama al cargar la página y también desde filtrarCategoria()
 * para mostrar la lista filtrada.
 *
 * @param {Array} platillos - Subconjunto del array menu a mostrar.
 *                            Por defecto muestra todos los platos que hay
 */
function renderMenu(platillos = menu) {
  // Referencia al contenedor donde se insertan las cards
  const contenedor = document.getElementById('contenedor-menu');

  // Limpia contenido previo antes de renderizar
  contenedor.innerHTML = '';

  // Crea una card por cada platillo del array recibido
  platillos.forEach(function(platillo) {

    //Columna Bootstrap para layout responsive
    const col = document.createElement('div');
    col.className = 'col-sm-6 col-lg-4';

    // Card principal
    const card = document.createElement('div');
    card.className = 'card-plato';

    // Badge categoría
    const badge = document.createElement('span');
    badge.className = 'badge-categoria';
    badge.textContent = platillo.categoria;

    // Nombre platillo
    const nombre = document.createElement('h3');
    nombre.className = 'nombre-plato';
    nombre.textContent = platillo.nombre;

    // Descripción
    const descripcion = document.createElement('p');
    descripcion.className = 'descripcion-plato';
    descripcion.textContent = platillo.descripcion;

    // Precio  en colones
    const precio = document.createElement('p');
    precio.className = 'precio-plato';
    // Usar toLocaleString para separador de miles en formato es-CR
    precio.textContent = '₡' + platillo.precio.toLocaleString('es-CR');

    card.appendChild(badge);
    card.appendChild(nombre);
    card.appendChild(descripcion);
    card.appendChild(precio);

    col.appendChild(card);
    contenedor.appendChild(col);
  });
}


 *
 * @param {string} categoria - 'Todos' | 'Entrada' | 'Plato Fuerte' | 'Postre'
 */
function filtrarCategoria(categoria) {
  //actualiza clase activo en los botones de filtro
  const botones = document.querySelectorAll('.btn-filtro');
  botones.forEach(function(btn) {
    //quita la clase activo a todos los botones
    btn.classList.remove('activo');

    // Identifica cual botón corresponde a la categoría clickeada
    const textBtn = btn.textContent.trim();
    if (
      textBtn === categoria ||
      (categoria === 'Todos'         && textBtn === 'Todos') ||
      (categoria === 'Entrada'       && textBtn === 'Entradas') ||
      (categoria === 'Plato Fuerte'  && textBtn === 'Platos Fuertes') ||
      (categoria === 'Postre'        && textBtn === 'Postres')
    ) {
      btn.classList.add('activo');
    }
  });

  // Filtrar o mostrar todos
  if (categoria === 'Todos') {
    renderMenu(menu);
  } else {
    const filtrados = menu.filter(function(platillo) {
      return platillo.categoria === categoria;
    });
    renderMenu(filtrados);
  }
}


/*reservas*/

/**
 * validarFormulario()
 * NECESARIO!
 *  - Nombre: obligatorio, mínimo 5 caracteres, solo letras y espacios
 *  - Correo: obligatorio, formato válido (Regex)
 *  - Fecha:  obligatoria, no puede ser fecha pasada
 *  - Hora:   obligatoria
 *  - Personas: obligatorio, entre 1 y 20
 *
 * @returns {boolean} true si todos los campos son válidos, false si hay algún error
 */
function validarFormulario() {
  // Indicador global de validez; se pone en false al encontrar cualquier error
  let esValido = true;

  /*nombre completo*/
  const nombreInput  = document.getElementById('nombre');
  const errorNombre  = document.getElementById('error-nombre');
  const regexNombre  = /^[A-Za-zÁÉÍÓÚáéíóúÑñÜü\s]+$/; // solo letras y espacios (incluye tildes)
  const valorNombre  = nombreInput.value.trim();

  if (valorNombre === '') {
    mostrarError(errorNombre, 'El nombre es obligatorio.');
    esValido = false;
  } else if (valorNombre.length < 5) {
    mostrarError(errorNombre, 'El nombre debe tener al menos 5 caracteres.');
    esValido = false;
  } else if (!regexNombre.test(valorNombre)) {
    mostrarError(errorNombre, 'El nombre solo puede contener letras y espacios.');
    esValido = false;
  } else {
    limpiarError(errorNombre);
  }

  /*correo*/
  const correoInput = document.getElementById('correo');
  const errorCorreo = document.getElementById('error-correo');
  const regexCorreo = /^[^\s@]+@[^\s@]+\.[^\s@]+$/; 
  const valorCorreo = correoInput.value.trim();

  if (valorCorreo === '') {
    mostrarError(errorCorreo, 'El correo electrónico es obligatorio.');
    esValido = false;
  } else if (!regexCorreo.test(valorCorreo)) {
    mostrarError(errorCorreo, 'Ingrese un correo electrónico válido.');
    esValido = false;
  } else {
    limpiarError(errorCorreo);
  }

  /*fecha reserva*/
  const fechaInput = document.getElementById('fecha');
  const errorFecha = document.getElementById('error-fecha');
  const valorFecha = fechaInput.value;

  if (valorFecha === '') {
    mostrarError(errorFecha, 'La fecha es obligatoria.');
    esValido = false;
  } else {
    // Comparar con la fecha de hoy 
    const hoy    = new Date();
    hoy.setHours(0, 0, 0, 0);
    const seleccionada = new Date(valorFecha + 'T00:00:00'); // evitar desfase de zona horaria

    if (seleccionada < hoy) {
      mostrarError(errorFecha, 'La fecha no puede ser en el pasado.');
      esValido = false;
    } else {
      limpiarError(errorFecha);
    }
  }

  /*hora*/
  const horaInput  = document.getElementById('hora');
  const errorHora  = document.getElementById('error-hora');

  if (horaInput.value === '') {
    mostrarError(errorHora, 'Seleccione una hora.');
    esValido = false;
  } else {
    limpiarError(errorHora);
  }

  /*numero persona*/
  const personasInput = document.getElementById('personas');
  const errorPersonas = document.getElementById('error-personas');
  const valorPersonas = parseInt(personasInput.value, 10);

  if (personasInput.value === '') {
    mostrarError(errorPersonas, 'El número de personas es obligatorio.');
    esValido = false;
  } else if (isNaN(valorPersonas) || valorPersonas < 1 || valorPersonas > 20) {
    mostrarError(errorPersonas, 'Ingrese un número entre 1 y 20.');
    esValido = false;
  } else {
    limpiarError(errorPersonas);
  }


  document.getElementById('btn-submit').disabled = !esValido;

  return esValido;
}

/**
 * agregarReserva
 * Lee los valores del formulario, crea un objeto de reserva,
 */
function agregarReserva() {
  //lee valores del formulario
  const nombre   = document.getElementById('nombre').value.trim();
  const correo   = document.getElementById('correo').value.trim();
  const fecha    = document.getElementById('fecha').value;
  const hora     = document.getElementById('hora').value;
  const personas = parseInt(document.getElementById('personas').value, 10);

  //crea objeto de reserva y guardarlo en el array
  const nuevaReserva = { nombre, correo, fecha, hora, personas };
  reservas.push(nuevaReserva);

  //crea la fila HTML para la tabla — clase requerida: .fila-reserva
  const fila = document.createElement('tr');
  fila.className = 'fila-reserva';

  if (personas >= 6) {
    fila.classList.add('vip');
  }


  const celdas = [nombre, correo, formatearFecha(fecha), hora, personas];
  celdas.forEach(function(dato) {
    const td = document.createElement('td');
    td.textContent = dato;
    fila.appendChild(td);
  });


  document.getElementById('cuerpo-tabla').appendChild(fila);

  limpiarFormulario();

  actualizarResumen();
}

/**
 * actualizarResumen
 * Recalcula y renderiza el bloque de resumen
 */
function actualizarResumen() {
  const contenedor = document.getElementById('resumen-reservas');

  // Si no hay reservas muestra mensaje inicial
  if (reservas.length === 0) {
    contenedor.innerHTML = '<p>Aún no hay reservas registradas.</p>';
    return;
  }

  // Calcular totales
  const totalReservas  = reservas.length;
  const totalPersonas  = reservas.reduce(function(acc, r) { return acc + r.personas; }, 0);

  // Encontrar la reserva con mayor número de personas
  const maxReserva = reservas.reduce(function(max, r) {
    return r.personas > max.personas ? r : max;
  }, reservas[0]);

  // Construir el HTML del resumen
  contenedor.innerHTML = `
    <h4>Resumen de Reservas</h4>
    <p><strong>Total de reservas registradas:</strong> ${totalReservas}</p>
    <p><strong>Total de personas esperadas:</strong> ${totalPersonas}</p>
    <p><strong>Reserva con más personas:</strong> ${maxReserva.nombre} (${maxReserva.personas} personas)</p>
  `;
}


/*funciones auxiliares*/

/**
 * mostrarError(elemento, mensaje)
 * Inserta el texto de error dentro del error-campo correspondiente.
 */
function mostrarError(elemento, mensaje) {
  elemento.textContent = mensaje;
}

/**
 * limpiarError(elemento)
 * Vacía el error-campo para ocultar el mensaje.
 */
function limpiarError(elemento) {
  elemento.textContent = '';
}

/**
 * limpiarFormulari
 * Resetea todos los campos del formulario y deshabilita el botón de envío.
 */
function limpiarFormulario() {
  document.getElementById('form-reserva').reset();
  document.getElementById('btn-submit').disabled = true;

  const errores = document.querySelectorAll('.error-campo');
  errores.forEach(function(el) { el.textContent = ''; });
}

/**
 *
 * @param {string} fechaISO - Fecha en formato ISO (ej: '2025-12-25')
 * @returns {string} Fecha formateada (ej: '25/12/2025')
 */
function formatearFecha(fechaISO) {
  const [anio, mes, dia] = fechaISO.split('-');
  return `${dia}/${mes}/${anio}`;
}


/*inicializacion*/

document.addEventListener('DOMContentLoaded', function () {
  // Renderizar el menú completo al cargar la página
  renderMenu();
  const camposObligatorios = ['nombre', 'correo', 'fecha', 'hora', 'personas'];
  camposObligatorios.forEach(function(id) {
    document.getElementById(id).addEventListener('input', validarFormulario);
    document.getElementById(id).addEventListener('change', validarFormulario);
  });
});


document.getElementById('form-reserva').addEventListener('submit', function (e) {
  e.preventDefault(); // Evitar recarga de página

  // Doble verificación antes de agregar la reserva
  if (validarFormulario()) {
    agregarReserva();
  }
});
