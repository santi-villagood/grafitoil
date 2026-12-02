/* ============================================================
   CONFIG.JS - Lo único que el dueño necesita editar.
   Cambiá textos, productos, promos y contactos acá y guardá.
   ============================================================ */
window.CONFIG = {
  empresa: {
    nombre: "Grafitoil",
    lema: "Máxima calidad hasta la última gota",
    bajada: "Grafitos y grasas lubricantes",
    descripcion: [
      "Nuestra amplia línea de productos cubre las necesidades más frecuentes de lubricación y protección en el sector industrial, mecánico y hogareño.",
      "Desarrollamos, producimos y comercializamos productos elaborados con las mejores materias primas y con los más altos estándares de producción.",
      "Grafitoil es la única empresa que desarrolló envases con pico dosificador y grasas en pomos de aluminio.",
      "Además ofrecemos promociones, muestras gratis de prueba, sistema de entrega, pago y financiación."
    ],
    logo: "images/logo.png" // subí el logo a /images con este nombre
  },
  contacto: {
    telefonos: ["0351-4657672", "0351-4663166"],
    whatsapp: "5493513263298",
    whatsappVisible: "+54 9 351 3263298",
    email: "contacto@grafitoil.com.ar",
    ciudad: "Córdoba, Argentina",
    redes: {
      instagram: "https://www.instagram.com/grafitoil/",
      facebook: "https://www.facebook.com/Grafitoil",
      twitter: "https://twitter.com/grafitoil"
    },
    datafiscal: "datafiscal.pdf"
  },
  moneda: "$",
  mostrarTotal: true, // el total solo se muestra si todos los productos tienen precio

  categorias: ["Grasas", "Grafitos", "Aceites y otros"],

  /* presentaciones: formatos disponibles (el cliente elige uno)
     price: null -> "Consultar precio"   |   promo: true -> aparece destacado
     image: ruta opcional, ej "images/productos/rulemanes.jpg"   */
  productos: [
    { id: "rulem", nombre: "Grasa para rulemanes y ejes rápidos", categoria: "Grasas",
      descripcion: "Para rulemanes y ejes de alta velocidad. Base de aceites minerales livianos (ISO 100) espesados con jabón de litio. Ideal para máquinas de coser y tejer.",
      presentaciones: ["Sachet 25gr", "Sachet 50gr", "Pomo 80gr", "Frasco 115gr", "Frasco 250gr", "Frasco 500gr", "Frasco 950gr", "Balde 4kg", "Balde 10kg", "Balde 18kg"], price: null, promo: false, image: "" },
    { id: "motogua", nombre: "Grasa para cabezales de motoguadaña", categoria: "Grasas",
      descripcion: "Única grasa en pomo de aluminio que sirve también de aplicador, con pico para una aplicación precisa. Para motoguadañas, amoladoras angulares, martillos neumáticos y motosierras.",
      presentaciones: ["Pomo 80gr", "Pomo 300gr"], price: null, promo: false, image: "" },
    { id: "litio", nombre: "Grasa de litio extrema presión", categoria: "Grasas", descripcion: "COMPLETAR descripción.", presentaciones: ["Consultar formatos"], price: null, promo: false, image: "" },
    { id: "semiejes", nombre: "Grasa especial para semiejes", categoria: "Grasas", descripcion: "COMPLETAR descripción.", presentaciones: ["Consultar formatos"], price: null, promo: false, image: "" },
    { id: "fibrosa", nombre: "Grasa fibrosa", categoria: "Grasas", descripcion: "COMPLETAR descripción.", presentaciones: ["Consultar formatos"], price: null, promo: false, image: "" },
    { id: "grafitada", nombre: "Grasa grafitada especial", categoria: "Grasas", descripcion: "COMPLETAR descripción.", presentaciones: ["Consultar formatos"], price: null, promo: false, image: "" },
    { id: "alta-grafito", nombre: "Grasa para alta temperatura con grafito", categoria: "Grasas", descripcion: "COMPLETAR descripción.", presentaciones: ["Consultar formatos"], price: null, promo: false, image: "" },
    { id: "alta-teflon", nombre: "Grasa para alta temperatura con teflón", categoria: "Grasas", descripcion: "COMPLETAR descripción.", presentaciones: ["Consultar formatos"], price: null, promo: false, image: "" },
    { id: "grafito-nat", nombre: "Grafito natural cristalino", categoria: "Grafitos", descripcion: "COMPLETAR descripción.", presentaciones: ["Consultar formatos"], price: null, promo: false, image: "" },
    { id: "aceite-coser", nombre: "Aceite liviano para máquinas de coser", categoria: "Aceites y otros", descripcion: "COMPLETAR descripción.", presentaciones: ["Consultar formatos"], price: null, promo: false, image: "" },
    { id: "aceite-cadena", nombre: "Aceite para cadena de motosierras", categoria: "Aceites y otros", descripcion: "COMPLETAR descripción.", presentaciones: ["Consultar formatos"], price: null, promo: false, image: "" },
    { id: "afloja", nombre: "Afloja tuercas", categoria: "Aceites y otros", descripcion: "COMPLETAR descripción.", presentaciones: ["Consultar formatos"], price: null, promo: false, image: "" }
    /* El listado original tiene más productos: agregalos copiando una línea. */
  ],

  promociones: [
    { titulo: "Muestras gratis de prueba", detalle: "Pedí una muestra y probá la calidad de Grafitoil antes de comprar.", vigencia: "Consultá disponibilidad" },
    { titulo: "Pago y financiación", detalle: "Consultá las opciones de pago y financiación vigentes.", vigencia: "Consultá por WhatsApp" }
  ]
};
