/* ============================================================
   CONFIG.JS  -  Lo único que el dueño necesita editar.
   Cambiá textos, productos, precios y promos acá y guardá.
   ============================================================ */
window.CONFIG = {
  empresa: {
    nombre: "Grafitoil",
    lema: "Máxima calidad hasta la última gota",
    descripcion: "COMPLETAR: breve historia de la empresa (2 o 3 líneas).",
    logo: "images/logo.png" // subí el logo a /images con este nombre
  },
  contacto: {
    telefono: "0351-4657672",
    whatsapp: "5493513263298", // formato internacional, sin + ni espacios
    email: "contacto@grafitoil.com.ar",
    direccion: "", // opcional
    redes: {
      instagram: "https://www.instagram.com/grafitoil/",
      facebook: "https://www.facebook.com/Grafitoil",
      twitter: "https://twitter.com/grafitoil"
    },
    datafiscal: "datafiscal.pdf"
  },
  moneda: "$",
  // true: el carrito muestra totales (solo si TODOS los productos tienen precio)
  mostrarTotal: true,

  categorias: ["Grafitados", "Lubricantes", "Otros"],

  /* price: null  ->  se muestra "Consultar precio"
     promo: true  ->  aparece también en Promociones
     image: ""    ->  ruta opcional, ej: "images/productos/grafito-250.jpg" */
  productos: [
    { id: "p1", nombre: "Grafito en polvo", categoria: "Grafitados", presentacion: "250 cc", descripcion: "COMPLETAR descripción.", price: null, promo: false, image: "" },
    { id: "p2", nombre: "Grasa grafitada", categoria: "Grafitados", presentacion: "250 cc", descripcion: "COMPLETAR descripción.", price: null, promo: true, image: "" },
    { id: "p3", nombre: "Lubricante en aerosol", categoria: "Lubricantes", presentacion: "300 cc", descripcion: "COMPLETAR descripción.", price: null, promo: false, image: "" }
  ],

  promociones: [
    { titulo: "COMPLETAR promoción", detalle: "Detalle y condiciones.", vigencia: "Hasta agotar stock" }
  ]
};
