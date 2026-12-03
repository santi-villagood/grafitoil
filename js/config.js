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
      descripcion: "Desarrollada para rulemanes y ejes sometidos a altas velocidades. Aceites minerales livianos (ISO 100) espesados con jabones de litio y aditivos especiales.",
      usos: "Máquinas de coser y tejer.",
      presentaciones: ["Sachet 25gr", "Sachet 50gr", "Pomo 80gr", "Frasco 115gr", "Frasco 250gr", "Frasco 500gr", "Frasco 950gr", "Balde 4kg", "Balde 10kg", "Balde 18kg"], price: null, promo: false, image: "" },
    { id: "motogua", nombre: "Grasa para cabezales de motoguadaña", categoria: "Grasas",
      descripcion: "Única grasa en pomo de aluminio que sirve también de aplicador en el cabezal. Fórmula probada por talleres de máquinas de jardín y ferreterías industriales.",
      usos: "Cabezales de motoguadaña, amoladoras angulares, martillos neumáticos y motosierras.",
      presentaciones: ["Pomo 80gr", "Pomo 300gr"], price: null, promo: false, image: "" },
    { id: "litio", nombre: "Grasa de litio extrema presión", categoria: "Grasas",
      descripcion: "Responde a especificaciones de grasas de Extrema Presión. Eficiente en grandes esfuerzos y altas temperaturas: la grasa por excelencia para múltiples usos.",
      usos: "Chasis y puntas de eje, crucetas, rodamientos, engranajes y mecanismos diversos.",
      presentaciones: ["Sachet 25gr", "Sachet 50gr", "Sachet 120gr", "Pomo 80gr", "Cartucho 300gr", "Cartucho 400gr", "Frasco 115gr", "Frasco 250gr", "Frasco 500gr", "Frasco 950gr", "Balde 4kg", "Balde 10kg", "Balde 18kg"], price: null, promo: false, image: "" },
    { id: "semiejes", nombre: "Grasa especial para semiejes", categoria: "Grasas",
      descripcion: "Formulada con aceites minerales de bases vírgenes de calidad certificada y aditivos de alto desempeño. Extiende hasta un 50 % la vida útil del fuelle frente a grasas standard.",
      usos: "Conjunto de piezas del semieje.",
      presentaciones: ["Sachet 120gr", "Frasco 100gr", "Frasco 250gr", "Frasco 500gr", "Balde 4kg", "Balde 10kg", "Balde 18kg"], price: null, promo: false, image: "" },
    { id: "fibrosa", nombre: "Grasa fibrosa", categoria: "Grasas",
      descripcion: "Grasa cálcica de fibra larga, con punto de goteo superior a 120 °C. Repele el agua y es apta para rulemanes de moderada velocidad.",
      usos: "Chasis de vehículos y rulemanes de moderada velocidad.",
      presentaciones: ["Sachet 25gr", "Sachet 50gr", "Sachet 120gr", "Frasco 100gr", "Frasco 250gr", "Frasco 500gr", "Balde 4kg", "Balde 10kg", "Balde 18kg"], price: null, promo: false, image: "" },
    { id: "grafitada", nombre: "Grasa grafitada especial", categoria: "Grasas",
      descripcion: "Con grafito y elementos que evitan su precipitación. Apta para uniones y robinetes de instalaciones de gas domiciliarias. Preferida de cerrajeros y mecánicos.",
      usos: "Uniones roscadas de gas domiciliario, cerraduras y automóviles.",
      presentaciones: ["Sachet 25gr", "Sachet 50gr", "Sachet 120gr", "Frasco 100gr", "Frasco 250gr", "Frasco 500gr", "Balde 4kg", "Balde 10kg", "Balde 18kg"], price: null, promo: false, image: "" },
    { id: "alta-grafito", nombre: "Grasa para alta temperatura con grafito", categoria: "Grasas",
      descripcion: "Para mecanismos sujetos a altas temperaturas, incluso con cargas severas. Excelente comportamiento en presencia de agua y apta para ambientes ácidos o alcalinos. Aditivos de Extrema Presión.",
      usos: "Mecanismos expuestos a altas temperaturas.",
      presentaciones: ["Sachet 50gr", "Pomo 80gr"], price: null, promo: false, image: "" },
    { id: "alta-teflon", nombre: "Grasa para alta temperatura con teflón", categoria: "Grasas",
      descripcion: "El teflón agrega resistencia y alarga el período entre engrases. Apta para la industria alimenticia en mecanismos sin contacto con los alimentos. NLGI 2.",
      usos: "Mecanismos de alta temperatura que requieren engrases espaciados.",
      presentaciones: ["Sachet 50gr", "Pomo 80gr", "Pomo 300gr", "Pomo 400gr"], price: null, promo: false, image: "" },
    { id: "grafito-nat", nombre: "Grafito natural cristalino", categoria: "Grafitos",
      descripcion: "Mineral extraído y purificado que se usa como lubricante seco. Su estructura laminar no retiene polvo del aire: lubrica sin engrasar. Con pico aplicador exclusivo.",
      usos: "Cerraduras, escobillas de limpiaparabrisas, colocación de vidrios de auto, pigmento para plásticos y pátinas en artesanías.",
      presentaciones: ["20 cm3", "60 cm3", "100 cm3", "500 cm3"], price: null, promo: false, image: "" },
    { id: "aceite-coser", nombre: "Aceite liviano para máquinas de coser", categoria: "Aceites y otros",
      descripcion: "Base de aceites livianos con aditivos que protegen de la oxidación y el desgaste. Alta protección y bajo índice de escurrimiento.",
      usos: "Máquinas de coser y tejer, armas y uso general en mecanismos.",
      presentaciones: ["100 cm3 (pack x 18 frascos con pico aplicador)"], price: null, promo: false, image: "" },
    { id: "aceite-cadena", nombre: "Aceite para cadena de motosierras", categoria: "Aceites y otros",
      descripcion: "Aceite mineral parafínico de media viscosidad, para lubricación a pérdida de las cadenas de corte. Punto de inflamación de 205 °C.",
      usos: "Cadenas de motosierras.",
      presentaciones: ["20 cm3", "60 cm3", "100 cm3", "500 cm3"], price: null, promo: false, image: "" },
    { id: "afloja", nombre: "Afloja tuercas", categoria: "Aceites y otros",
      descripcion: "Para extraer bulones y tornillos sin daños ni grandes esfuerzos. Fórmula probada durante años por empresas montadoras de automóviles. Destraba mecanismos y remueve óxido.",
      usos: "Bulones, tornillos y mecanismos trabados.",
      presentaciones: ["Pack x 16 frascos con pico aplicador"], price: null, promo: false, image: "" }
  ],

  /* Sección "Distribuidores": editá textos y rubros acá */
  distribuidores: {
    titulo: "¿Querés vender o distribuir nuestros productos?",
    bajada: "Más de 40 grasas, aceites y lubricantes para el sector industrial, mecánico y hogareño. Distribuimos a todo el país.",
    puntos: [
      "Línea completa: grasas, grafitos, aceites y desmoldantes",
      "Envases con pico dosificador y pomos de aluminio, únicos en el mercado",
      "Muestras gratis de prueba, entrega, pago y financiación"
    ],
    nota: "Te respondemos por WhatsApp o teléfono a la brevedad.",
    rubros: ["Ferretería", "Repuestos / Casa de lubricantes", "Agro / Maquinaria", "Industria", "Otro"]
  },

  faq: [
    { q: "¿Cómo hago un pedido?", a: "Elegí los productos y la presentación, sumalos a Mi pedido y envialo por WhatsApp. Te confirmamos disponibilidad, precio y envío." },
    { q: "¿Hacen envíos a todo el país?", a: "Sí, distribuimos a todo el país. Consultanos por WhatsApp para coordinar el envío a tu localidad." },
    { q: "¿Puedo retirar el pedido?", a: "Sí, podés optar por compra directa o con envío. Coordinamos los detalles por WhatsApp." },
    { q: "¿Qué formas de pago hay?", a: "Contamos con sistema de pago y financiación. Consultá las opciones vigentes por WhatsApp o teléfono." },
    { q: "¿Tienen muestras gratis?", a: "Sí, ofrecemos muestras gratis de prueba para que conozcas la calidad antes de comprar. Consultá disponibilidad." },
    { q: "Quiero vender sus productos, ¿cómo sigo?", a: "Completá el formulario de la sección Distribuidores y te contactamos a la brevedad." }
  ],

  promociones: [
    { titulo: "Muestras gratis de prueba", detalle: "Pedí una muestra y probá la calidad de Grafitoil antes de comprar.", vigencia: "Consultá disponibilidad" },
    { titulo: "Pago y financiación", detalle: "Consultá las opciones de pago y financiación vigentes.", vigencia: "Consultá por WhatsApp" }
  ]
};
