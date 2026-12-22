/* Asistente de dudas de Fusion 222.
   Responde preguntas frecuentes al instante y pasa a WhatsApp lo que no sabe.
   Modo: <script src="/assets/asistente.js" data-modo="usa"></script> (o data-modo="mx"). */
(function () {
  const WA = '525565234119';
  const modo = (document.currentScript && document.currentScript.dataset.modo) || 'mx';
  const usa = modo === 'usa';

  // ---------- Base de respuestas ----------
  // claves: palabras que activan la respuesta (sin acentos, en minúsculas)
  const R = [
    usa ? {
      id: 'servicios', chip: '¿Qué hacen?',
      claves: ['que hacen', 'servicio', 'ofrecen', 'hacen', 'crm', 'sistema', 'web', 'pagina', 'marketing', 'anuncio', 'publicidad', 'campana', 'google', 'maps', 'redes', 'instagram', 'facebook', 'restaurante', 'uber', 'doordash', 'grubhub', 'pedidos'],
      txt: 'Posicionamos tu negocio en EE.UU. como una gran marca:<br>• <b>Sitio web</b> profesional<br>• <b>Marketing digital</b>: campañas en Instagram, Facebook y Google<br>• <b>Manejo de redes sociales</b><br>• <b>Perfil de Google</b> para aparecer en Google Maps<br>• <b>Chatbots con IA</b> para WhatsApp, Facebook e Instagram<br>• <b>CRM a la medida</b><br>• Para restaurantes: alta en <b>Uber Eats, DoorDash, Grubhub</b> y más'
    } : {
      id: 'servicios', chip: '¿Qué hacen?',
      claves: ['que hacen', 'servicio', 'ofrecen', 'hacen', 'crm', 'sistema', 'app', 'aplicacion', 'marketing', 'anuncio', 'publicidad', 'campana', 'google', 'maps'],
      txt: 'Somos tu equipo digital completo:<br>• <b>CRM y sistemas a la medida</b> para clientes, ventas, cobranza e inventario<br>• <b>Chatbots con IA</b> de WhatsApp, Facebook e Instagram<br>• <b>Marketing digital</b>: campañas en Instagram, Facebook y Google<br>• <b>Perfil de Google</b> para aparecer en Google Maps<br>• <b>Páginas web y landings</b><br>• <b>Tiendas en línea</b> con pagos<br>• <b>Automatizaciones</b>: recordatorios de pago, reportes y respaldos<br>• <b>Identidad de marca</b>: logo, colores y manual'
    },
    usa ? {
      id: 'precios', chip: 'Precios',
      claves: ['precio', 'cuesta', 'costo', 'cuanto', 'cobran', 'tarifa', 'dolar', 'usd', 'cotiza'],
      txt: 'Cada negocio es diferente, así que <b>cotizamos tu proyecto gratis</b>. Escríbenos por WhatsApp y te mandamos una propuesta a tu medida, sin compromiso.',
      wa: true
    } : {
      id: 'precios', chip: 'Precios',
      claves: ['precio', 'cuesta', 'costo', 'cuanto', 'cobran', 'tarifa'],
      txt: 'Cada sistema es a la medida, así que el precio depende de lo que necesites. Llena el cuestionario de <b>Cotizar</b> (toma 1 minuto) y te enviamos una propuesta con precio, etapas y tiempos.'
    },
    {
      id: 'tiempos', chip: '¿Cuánto tardan?',
      claves: ['tarda', 'tiempo', 'dias', 'semanas', 'entrega', 'rapido', 'cuando'],
      txt: 'Un chatbot o una landing toman de <b>5 a 10 días</b>. Un sistema o CRM a la medida toma de <b>3 a 6 semanas</b>, según el alcance. Te mostramos avances durante el proceso.'
    },
    {
      id: 'metodo', chip: '¿Cómo trabajan?',
      claves: ['como trabajan', 'metodo', 'proceso', 'pasos', '222', 'empezar', 'inicio'],
      txt: 'Con el <b>método 222</b>:<br>1. <b>Escuchar</b>: platicamos para entender tu negocio.<br>2. <b>Construir</b>: diseñamos tu sistema y lo ajustamos contigo.<br>3. <b>Acompañar</b>: lo dejamos funcionando, capacitamos a tu equipo y seguimos a tu lado.'
    },
    usa ? {
      id: 'pagos', chip: 'Formas de pago',
      claves: ['pago', 'pagar', 'paypal', 'stripe', 'wise', 'tarjeta', 'transferencia', 'anticipo'],
      txt: 'Aceptamos tarjeta (Stripe), PayPal, Wise y transferencia. Normalmente es <b>50% para iniciar y 50% al entregar</b>.'
    } : {
      id: 'pagos', chip: 'Formas de pago',
      claves: ['pago', 'pagar', 'tarjeta', 'transferencia', 'anticipo', 'factura'],
      txt: 'Normalmente es <b>50% para iniciar y 50% al entregar</b>. Para proyectos grandes lo dividimos por etapas. Escríbenos y te damos los detalles.'
    },
    {
      id: 'portafolio', chip: 'Proyectos',
      claves: ['portafolio', 'proyecto', 'ejemplo', 'clientes', 'trabajos', 'han hecho'],
      txt: 'Hemos creado sistemas para una inmobiliaria, una empresa de remodelaciones, un distribuidor de consumibles, un centro de estimulación temprana y más. <a href="/#portafolio">Ver portafolio ↗</a>'
    },
    {
      id: 'idioma', chip: usa ? '¿Atienden en EE.UU.?' : '¿Dónde están?',
      claves: ['donde', 'ubicacion', 'estados unidos', 'eeuu', 'usa', 'mexico', 'remoto', 'ingles', 'idioma', 'estado'],
      txt: usa
        ? 'Sí. Estamos en México y trabajamos 100% remoto con negocios de cualquier estado de EE.UU., <b>todo en español</b>. El chatbot que hacemos para tu negocio puede contestar a tus clientes en inglés y en español.'
        : 'Estamos en México y trabajamos de forma remota, así que atendemos negocios de cualquier ciudad. También trabajamos con negocios hispanos en EE.UU.: <a href="/usa">ver más ↗</a>'
    },
    {
      id: 'soporte', chip: 'Soporte',
      claves: ['soporte', 'cambio', 'despues', 'mantenimiento', 'falla', 'ayuda', 'garantia'],
      txt: 'No te dejamos solo. Los cambios pequeños del primer mes van incluidos. Después puedes contratar soporte mensual o pagar por cambio.'
    },
    {
      id: 'contacto', chip: 'Hablar con alguien',
      claves: ['hablar', 'contacto', 'whatsapp', 'llamar', 'telefono', 'correo', 'persona', 'asesor'],
      txt: 'Con gusto. Escríbenos por WhatsApp y te contestamos en persona.', wa: true
    }
  ];

  const norm = s => s.toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '');
  const waLink = t => 'https://wa.me/' + WA + '?text=' + encodeURIComponent(t);
  const saludo = usa
    ? '¡Hola! 👋 Soy el asistente de Fusion 222. Posicionamos negocios hispanos en EE.UU. con web, marketing, redes, Google, chatbots y CRM. ¿En qué te ayudo?'
    : '¡Hola! 👋 Soy el asistente de Fusion 222. Te ayudo con tus dudas sobre sistemas, CRM, páginas web y más. ¿Qué te gustaría saber?';

  // ---------- Estilos ----------
  const css = `
  .f2a-btn{position:fixed;right:22px;bottom:92px;z-index:45;width:60px;height:60px;border-radius:50%;border:0;cursor:pointer;
    background:linear-gradient(135deg,#5B3DF5,#22D3EE);box-shadow:0 12px 30px rgba(91,61,245,.45);display:grid;place-items:center;transition:transform .2s}
  .f2a-btn:hover{transform:scale(1.06)}
  .f2a-btn svg{width:28px;height:28px;fill:#fff}
  .f2a-dot{position:absolute;top:4px;right:4px;width:14px;height:14px;border-radius:50%;background:#22D3EE;border:2px solid #14132B}
  .f2a-hint{position:fixed;right:92px;bottom:104px;z-index:45;background:#fff;color:#16161D;font:500 13.5px Inter,system-ui,sans-serif;
    padding:10px 14px;border-radius:14px 14px 4px 14px;box-shadow:0 10px 30px rgba(20,19,43,.18);cursor:pointer;max-width:220px}
  .f2a-panel{position:fixed;right:22px;bottom:92px;z-index:60;width:370px;max-width:calc(100vw - 24px);height:540px;max-height:calc(100vh - 120px);
    background:#F5F4FF;border-radius:22px;box-shadow:0 30px 70px rgba(20,19,43,.35);display:none;flex-direction:column;overflow:hidden;font-family:Inter,system-ui,sans-serif}
  .f2a-open .f2a-panel{display:flex} .f2a-open .f2a-btn,.f2a-open .f2a-hint{display:none}
  .f2a-head{background:#14132B;color:#fff;padding:16px 18px;display:flex;align-items:center;gap:12px}
  .f2a-av{width:40px;height:40px;border-radius:12px;background:rgba(255,255,255,.08);display:grid;place-items:center}
  .f2a-av img{width:26px}
  .f2a-head b{font-family:Sora,system-ui,sans-serif;font-size:15px;display:block}
  .f2a-head small{font-size:12px;color:#22D3EE}
  .f2a-x{margin-left:auto;background:rgba(255,255,255,.1);border:0;color:#fff;width:34px;height:34px;border-radius:10px;font-size:18px;cursor:pointer}
  .f2a-msgs{flex:1;overflow-y:auto;padding:16px;display:flex;flex-direction:column;gap:10px}
  .f2a-m{max-width:86%;padding:11px 14px;border-radius:16px;font-size:14.5px;line-height:1.5}
  .f2a-m a{color:#5B3DF5;font-weight:600}
  .f2a-bot{background:#fff;color:#16161D;border-bottom-left-radius:4px;align-self:flex-start;box-shadow:0 1px 0 rgba(20,19,43,.06)}
  .f2a-yo{background:#5B3DF5;color:#fff;border-bottom-right-radius:4px;align-self:flex-end}
  .f2a-wa{display:inline-block;margin-top:8px;background:#25D366;color:#fff!important;text-decoration:none;padding:9px 14px;border-radius:12px;font-weight:600}
  .f2a-chips{display:flex;flex-wrap:wrap;gap:7px;padding:0 16px 12px}
  .f2a-chips button{border:1px solid rgba(91,61,245,.35);background:#fff;color:#4B2FE0;font:600 13px Inter,system-ui,sans-serif;padding:8px 12px;border-radius:999px;cursor:pointer}
  .f2a-chips button:hover{background:#5B3DF5;color:#fff}
  .f2a-form{display:flex;gap:8px;padding:12px;background:#fff;border-top:1px solid rgba(20,19,43,.08)}
  .f2a-form input{flex:1;border:0;background:#F5F4FF;border-radius:12px;padding:12px 14px;font:15px Inter,system-ui,sans-serif;outline:none;color:#16161D}
  .f2a-form button{border:0;background:#5B3DF5;color:#fff;border-radius:12px;width:46px;cursor:pointer;font-size:18px}
  .f2a-typing{display:inline-flex;gap:4px}
  .f2a-typing i{width:6px;height:6px;border-radius:50%;background:#A78BFA;animation:f2aT 1s infinite}
  .f2a-typing i:nth-child(2){animation-delay:.15s}.f2a-typing i:nth-child(3){animation-delay:.3s}
  @keyframes f2aT{50%{opacity:.3;transform:translateY(-3px)}}
  @media (max-width:680px){
    .f2a-btn{right:14px;bottom:82px;width:54px;height:54px}
    .f2a-hint{right:76px;bottom:90px}
    .f2a-panel{right:12px;left:12px;bottom:12px;width:auto;max-width:none;height:calc(100vh - 100px);max-height:none}
  }`;
  const st = document.createElement('style'); st.textContent = css; document.head.appendChild(st);

  // ---------- Estructura ----------
  const root = document.createElement('div');
  root.innerHTML = `
    <div class="f2a-hint" role="button" tabindex="0">¿Tienes dudas? Pregúntame 👋</div>
    <button class="f2a-btn" type="button" aria-label="Abrir asistente de dudas">
      <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 3C6.5 3 2 6.9 2 11.7c0 2.4 1.1 4.6 3 6.2L4.3 21l3.9-1.8c1.2.4 2.5.6 3.8.6 5.5 0 10-3.9 10-8.7S17.5 3 12 3zm-4 10a1.3 1.3 0 110-2.6A1.3 1.3 0 018 13zm4 0a1.3 1.3 0 110-2.6 1.3 1.3 0 010 2.6zm4 0a1.3 1.3 0 110-2.6 1.3 1.3 0 010 2.6z"/></svg>
      <span class="f2a-dot"></span>
    </button>
    <div class="f2a-panel" role="dialog" aria-label="Asistente de Fusion 222">
      <div class="f2a-head">
        <div class="f2a-av"><img src="/assets/fusion222-simbolo.svg" alt=""></div>
        <div><b>Asistente Fusion 222</b><small>● Responde al instante</small></div>
        <button class="f2a-x" type="button" aria-label="Cerrar">×</button>
      </div>
      <div class="f2a-msgs" aria-live="polite"></div>
      <div class="f2a-chips"></div>
      <form class="f2a-form"><input type="text" placeholder="Escribe tu pregunta…" aria-label="Tu pregunta" maxlength="300"><button type="submit" aria-label="Enviar">➤</button></form>
    </div>`;
  document.body.appendChild(root);

  const $ = s => root.querySelector(s);
  const msgs = $('.f2a-msgs'), chips = $('.f2a-chips'), input = $('.f2a-form input');
  let iniciado = false;

  function burbuja(html, quien) {
    const d = document.createElement('div');
    d.className = 'f2a-m ' + (quien === 'yo' ? 'f2a-yo' : 'f2a-bot');
    if (quien === 'yo') d.textContent = html; else d.innerHTML = html;
    msgs.appendChild(d); msgs.scrollTop = msgs.scrollHeight;
    return d;
  }
  function responder(html) {
    const t = burbuja('<span class="f2a-typing"><i></i><i></i><i></i></span>', 'bot');
    setTimeout(() => { t.innerHTML = html; msgs.scrollTop = msgs.scrollHeight; pintarChips(); }, 550);
  }
  function pintarChips() {
    chips.innerHTML = '';
    R.forEach(r => {
      const b = document.createElement('button'); b.type = 'button'; b.textContent = r.chip;
      b.onclick = () => { burbuja(r.chip, 'yo'); contestar(r); };
      chips.appendChild(b);
    });
  }
  function contestar(r, pregunta) {
    let html = r.txt;
    if (r.wa) html += `<br><a class="f2a-wa" href="${waLink('Hola Fusion 222, ' + (usa ? 'tengo un negocio en EE.UU. y ' : '') + 'me gustaría platicar de un proyecto.')}" target="_blank" rel="noopener">Abrir WhatsApp</a>`;
    else html += `<br><small style="color:#5E6170">¿Algo más? Toca otra pregunta o escríbela.</small>`;
    responder(html);
  }
  function buscar(texto) {
    const t = norm(texto);
    let mejor = null, puntos = 0;
    R.forEach(r => {
      const p = r.claves.reduce((n, c) => n + (t.includes(c) ? c.length : 0), 0);
      if (p > puntos) { puntos = p; mejor = r; }
    });
    return mejor;
  }
  function abrir() {
    document.body.classList.add('f2a-open');
    if (!iniciado) { iniciado = true; responder(saludo); }
    setTimeout(() => input.focus({ preventScroll: true }), 50);
  }
  function cerrar() { document.body.classList.remove('f2a-open'); }

  $('.f2a-btn').onclick = abrir;
  $('.f2a-hint').onclick = abrir;
  $('.f2a-x').onclick = cerrar;
  document.addEventListener('keydown', e => { if (e.key === 'Escape') cerrar(); });
  $('.f2a-form').addEventListener('submit', e => {
    e.preventDefault();
    const q = input.value.trim(); if (!q) return;
    input.value = ''; burbuja(q, 'yo');
    const r = buscar(q);
    if (r) contestar(r, q);
    else responder(`Buena pregunta. Para darte una respuesta exacta, mejor te contesta una persona del equipo:<br><a class="f2a-wa" href="${waLink('Hola Fusion 222, tengo una duda: ' + q)}" target="_blank" rel="noopener">Preguntar por WhatsApp</a>`);
  });

  // Oculta la burbuja de invitación después de 12 segundos
  setTimeout(() => { const h = $('.f2a-hint'); if (h) h.style.display = 'none'; }, 12000);
})();
