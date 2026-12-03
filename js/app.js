(() => {
  const C = window.CONFIG, $ = s => document.querySelector(s);
  const money = n => C.moneda + n.toLocaleString("es-AR");
  const wa = (txt = "") => `https://wa.me/${C.contacto.whatsapp}${txt ? "?text=" + encodeURIComponent(txt) : ""}`;
  let cart = {}, cat = "Todos", query = "";
  try { cart = JSON.parse(localStorage.getItem("gf_cart")) || {}; } catch (e) {}

  // Datos de empresa y contacto
  document.title = `${C.empresa.nombre} | ${C.empresa.lema}`;
  $("#brandName").textContent = C.empresa.nombre;
  $("#lema").textContent = C.empresa.lema;
  $("#descEmpresa").innerHTML = C.empresa.descripcion.map(t => `<p>${t}</p>`).join("");
  $("#copy").textContent = `© ${new Date().getFullYear()} ${C.empresa.nombre}. Todos los derechos reservados.`;
  $("#fiscal").href = $("#fiscalBadge").href = C.contacto.datafiscal;
  $("#sx").href = C.contacto.redes.twitter; $("#sf").href = C.contacto.redes.facebook; $("#si").href = C.contacto.redes.instagram;
  $("#faqList").innerHTML = (C.faq || []).map(f => `<details><summary>${f.q}</summary><p>${f.a}</p></details>`).join("");
  const mb = $("#menuBtn"), nav = $("#nav");
  mb.onclick = () => { const o = nav.classList.toggle("open"); mb.setAttribute("aria-expanded", o); };
  nav.onclick = e => { if (e.target.closest("a")) { nav.classList.remove("open"); mb.setAttribute("aria-expanded", false); } };
  $("#q").oninput = e => { query = e.target.value.trim().toLowerCase(); renderGrid(); };
  ["#heroWa", "#waFloat"].forEach(s => $(s).href = wa(`Hola ${C.empresa.nombre}, quiero hacer una consulta.`));
  const logo = $("#logo");
  logo.onload = () => { logo.hidden = false; $("#brandName").hidden = true; };
  logo.src = C.empresa.logo; logo.alt = C.empresa.nombre;

  const k = C.contacto, redes = Object.entries(k.redes).map(([n, u]) => `<a href="${u}" target="_blank" rel="noopener">${n[0].toUpperCase() + n.slice(1)}</a>`).join(" · ");
  $("#contactList").innerHTML = [
    `Teléfonos: ${k.telefonos.map(t => `<a href="tel:${t.replace(/\D/g, "")}">${t}</a>`).join(" / ")}`,
    `WhatsApp: <a href="${wa()}" target="_blank" rel="noopener">${k.whatsappVisible}</a>`,
    `Email: <a href="mailto:${k.email}">${k.email}</a>`,
    `Ubicación: ${k.ciudad}`,
    `Redes: ${redes}`
  ].filter(Boolean).map(t => `<li>${t}</li>`).join("");

  // Promociones
  const promos = C.promociones || [];
  $("#promoList").innerHTML = promos.map(p => `<article class="promo"><h3>${p.titulo}</h3><p>${p.detalle}</p><small>${p.vigencia || ""}</small></article>`).join("");
  if (!promos.length) { $("#promos").hidden = true; $("#navPromos").hidden = true; }

  // Catálogo
  const cats = ["Todos", ...C.categorias];
  $("#filters").innerHTML = cats.map(c => `<button aria-pressed="${c === cat}" data-c="${c}">${c}</button>`).join("");
  function setCat(c) {
    cat = c;
    document.querySelectorAll("#filters button").forEach(x => x.setAttribute("aria-pressed", x.dataset.c === cat));
    renderGrid();
  }
  $("#filters").onclick = e => { const b = e.target.closest("button"); if (b) setCat(b.dataset.c); };

  // Accesos por categoría
  $("#cats").innerHTML = C.categorias.map(c => {
    const n = C.productos.filter(p => p.categoria === c).length;
    return `<button class="cat" data-c="${c}"><b>${c}</b><span>${n} producto${n === 1 ? "" : "s"}</span></button>`;
  }).join("");
  $("#cats").onclick = e => {
    const b = e.target.closest(".cat"); if (!b) return;
    setCat(b.dataset.c);
    $("#productos").scrollIntoView({ behavior: "smooth" });
  };

  // Encabezado: logo grande arriba, normal al scrollear
  const bar = $(".top");
  const onScroll = () => { const y = window.scrollY; if (y > 60) bar.classList.remove("big"); else if (y < 20) bar.classList.add("big"); };
  addEventListener("scroll", onScroll, { passive: true }); onScroll();

  function renderGrid() {
    const norm = s => (s || "").toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "");
    const list = C.productos.filter(p => (cat === "Todos" || p.categoria === cat) && (!query || norm(p.nombre + " " + p.descripcion + " " + (p.usos || "")).includes(norm(query))));
    $("#noRes").hidden = list.length > 0;
    $("#grid").innerHTML = list.map(p => `
      <article class="card">
        <div class="thumb" ${p.image ? `style="background-image:url('${p.image}')"` : ""}>${p.image ? "" : p.nombre[0]}</div>
        <div class="body">
          ${p.promo ? '<span class="tag">Promo</span>' : ""}
          <h3>${p.nombre}</h3>
          <p>${p.descripcion || ""}</p>
          ${p.usos ? `<p class="usos"><b>Usos:</b> ${p.usos}</p>` : ""}
          <div class="price">${p.price ? money(p.price) : "Consultar precio"}</div>
          ${p.presentaciones.length > 1 ? `<select class="pres" aria-label="Presentación">${p.presentaciones.map(x => `<option>${x}</option>`).join("")}</select>` : ""}
          <button class="add" data-id="${p.id}">Agregar al pedido</button>
        </div>
      </article>`).join("");
  }
  $("#grid").onclick = e => { const b = e.target.closest(".add"); if (b) { const sel = b.parentElement.querySelector(".pres"); change(b.dataset.id + "|" + (sel ? sel.value : C.productos.find(p => p.id === b.dataset.id).presentaciones[0]), 1, true); } };

  // Carrito
  const find = k => C.productos.find(p => p.id === k.split("|")[0]);
  const pres = k => k.split("|")[1] || "";
  function change(id, d, open) {
    cart[id] = (cart[id] || 0) + d;
    if (cart[id] <= 0) delete cart[id];
    localStorage.setItem("gf_cart", JSON.stringify(cart));
    renderCart(); if (open) toggle(true);
  }
  function renderCart() {
    const ids = Object.keys(cart).filter(find);
    $("#cartCount").textContent = ids.reduce((s, i) => s + cart[i], 0);
    $("#cartItems").innerHTML = ids.length ? ids.map(i => { const p = find(i); return `
      <div class="row"><b>${p.nombre}<br><small>${pres(i)}</small></b>
      <button data-id="${i}" data-d="-1" aria-label="Quitar uno">−</button><span>${cart[i]}</span>
      <button data-id="${i}" data-d="1" aria-label="Agregar uno">+</button></div>`; }).join("")
      : '<p class="empty">Todavía no agregaste productos.</p>';
    const priced = ids.length && ids.every(i => find(i).price);
    $("#total").textContent = C.mostrarTotal && priced ? "Total: " + money(ids.reduce((s, i) => s + find(i).price * cart[i], 0)) : (ids.length ? "Te confirmamos el precio por WhatsApp." : "");
    $("#orderForm button").disabled = !ids.length;
  }
  $("#cartItems").onclick = e => { const b = e.target.closest("button"); if (b) change(b.dataset.id, +b.dataset.d); };

  const drawer = $("#drawer"), scrim = $("#scrim");
  function toggle(open) { drawer.classList.toggle("open", open); drawer.setAttribute("aria-hidden", !open); scrim.hidden = !open; }
  $("#openCart").onclick = () => toggle(true);
  $("#closeCart").onclick = scrim.onclick = () => toggle(false);
  document.addEventListener("keydown", e => e.key === "Escape" && toggle(false));

  // Enviar pedido por WhatsApp (mensaje ordenado para el dueño)
  $("#orderForm").onsubmit = e => {
    e.preventDefault();
    const f = new FormData(e.target), ids = Object.keys(cart).filter(find);
    const lines = ids.map(i => { const p = find(i); return `• ${cart[i]} x ${p.nombre}${pres(i) ? " (" + pres(i) + ")" : ""}`; });
    const msg = [`*Nuevo pedido - ${C.empresa.nombre}*`, `Cliente: ${f.get("nombre")}`, `Envío: ${f.get("envio")}`, "", ...lines,
      f.get("nota") ? `\nComentarios: ${f.get("nota")}` : "", `\nPedido web: ${new Date().toLocaleString("es-AR")}`].join("\n");
    window.open(wa(msg), "_blank", "noopener");
  };

  // Distribuidores
  const D = C.distribuidores;
  if (D) {
    $("#distTitulo").textContent = D.titulo;
    $("#distBajada").textContent = D.bajada;
    $("#distList").innerHTML = D.puntos.map(t => `<li>${t}</li>`).join("");
    $("#distNote").textContent = D.nota || "";
    $("#distRubro").innerHTML = D.rubros.map(r => `<option>${r}</option>`).join("");
    $("#distForm").onsubmit = e => {
      e.preventDefault();
      const f = new FormData(e.target);
      const msg = [`*Consulta de distribuidor - ${C.empresa.nombre}*`, `Nombre: ${f.get("nombre")}`, `Teléfono: ${f.get("tel")}`,
        f.get("mail") ? `E-mail: ${f.get("mail")}` : "", f.get("zona") ? `Zona: ${f.get("zona")}` : "", `Rubro: ${f.get("rubro")}`].filter(Boolean).join("\n");
      window.open(wa(msg), "_blank", "noopener");
    };
  } else { $("#distribuidores").hidden = true; document.querySelector('.nav a[href="#distribuidores"]').hidden = true; }

  renderGrid(); renderCart();
})();
