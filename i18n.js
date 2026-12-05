// Idioma según el país de origen del usuario: Brasil/Portugal → portugués; países hispanos → español; el resto → inglés.
// Traduce el texto ya dibujado (la app se escribe en español) con un diccionario: frases largas primero, palabras sueltas con borde.
(function () {
  const sinAc = s => (s || "").toLowerCase().normalize("NFD").replace(/[̀-ͯ]/g, "").trim();
  const HISP = /^(argentina|uruguay|chile|paraguay|bolivia|peru|ecuador|colombia|venezuela|mexico|espana|spain|cuba|panama|costa rica|nicaragua|honduras|guatemala|el salvador|republica dominicana|puerto rico)$/;
  function idioma() {
    let pais = "";
    try { const P = JSON.parse(localStorage.getItem("k_perfiles") || "{}"), A = localStorage.getItem("k_activo"); pais = (P[A] || {}).pais || "" } catch (e) {}
    const p = sinAc(pais);
    if (p) return /^(brasil|brazil|portugal)$/.test(p) ? "pt" : HISP.test(p) ? "es" : "en";
    const n = (navigator.language || "es").slice(0, 2);
    return n == "pt" ? "pt" : n == "en" ? "en" : "es";
  }
  const L = window.LANG = idioma();
  window.LOC = { es: "es-AR", pt: "pt-BR", en: "en-GB" }[L];
  document.documentElement.lang = L;
  // si cambia el país o el usuario y con eso el idioma, se recarga en el idioma nuevo
  document.addEventListener("change", e => { if (e.target && (e.target.id == "pais" || e.target.id == "perfil")) setTimeout(() => { if (idioma() != L) location.reload() }, 200) });
  if (L == "es") { window.tr = s => s; return }

  // [español, portugués, inglés]
  const D = [
    ["Cargando pronóstico…", "Carregando previsão…", "Loading forecast…"],
    ["No se pudo bajar el pronóstico", "Não foi possível baixar a previsão", "Couldn't download the forecast"],
    ["Actualizado", "Atualizado", "Updated"],
    ["Usuario", "Usuário", "User"],
    ["Apellido *", "Sobrenome *", "Last name *"],
    ["País de origen *", "País de origem *", "Country of origin *"],
    ["tu apellido", "seu sobrenome", "your last name"],
    ["ej. Argentina", "ex. Brasil", "e.g. Germany"],
    ["Peso (kg)", "Peso (kg)", "Weight (kg)"],
    ["Equipo", "Equipamento", "Gear"],
    ["Otro wing / genérico", "Outro wing / genérico", "Other wing / generic"],
    ["Otro / genérico", "Outro / genérico", "Other / generic"],
    ["Líneas (m)", "Linhas (m)", "Lines (m)"],
    ["Arranco con (kn)", "Começo com (kn)", "I start at (kn)"],
    ["Sobrado con (kn)", "Sobrando com (kn)", "Overpowered at (kn)"],
    ["Tu nombre, apellido, país y equipo se guardan para las estadísticas de la app.", "Seu nome, sobrenome, país e equipamento são salvos para as estatísticas do app.", "Your name, last name, country and gear are saved for the app's statistics."],
    ["＋ Nuevo usuario…", "＋ Novo usuário…", "＋ New user…"],
    ["✕ Borrar", "✕ Apagar", "✕ Delete"],
    ["Nombre del nuevo usuario", "Nome do novo usuário", "New user's name"],
    ["Mi perfil", "Meu perfil", "My profile"],
    ["rango", "faixa", "range"],
    ["líneas", "linhas", "lines"],
    ["Brasil · Ceará · Fortaleza y oeste", "Brasil · Ceará · Fortaleza e oeste", "Brazil · Ceará · Fortaleza & west"],
    ["Brasil · Ceará · Jericoacoara", "Brasil · Ceará · Jericoacoara", "Brazil · Ceará · Jericoacoara"],
    ["Brasil · Ceará · Litoral este", "Brasil · Ceará · Litoral leste", "Brazil · Ceará · East coast"],
    ["España · Cataluña", "Espanha · Catalunha", "Spain · Catalonia"],
    ["📲 Cómo instalarla / compartirla", "📲 Como instalar / compartilhar", "📲 How to install / share"],
    // tarjetas de arriba
    ["Viento ahora (mapa)", "Vento agora (mapa)", "Wind now (map)"],
    ["Viento ahora", "Vento agora", "Wind now"],
    ["Marea ahora", "Maré agora", "Tide now"],
    ["subiendo", "subindo", "rising"],
    ["bajando", "baixando", "falling"],
    ["Para tu", "Para seu", "For your"],
    ["No sopla, cambiá de plan", "Sem vento, mude de plano", "No wind, change plans"],
    ["Esperá que sople un poco más", "Espere ventar um pouco mais", "Wait for a bit more wind"],
    ["Vas a andar justito", "Vai andar no limite", "You'll barely get going"],
    ["Metete que sopla", "Entra que está ventando", "Go, it's blowing"],
    ["Usá kite de", "Use kite de", "Use kite"],
    ["Usá wing de", "Use wing de", "Use wing"],
    ["estás pasado", "está sobrado", "overpowered"],
    ["salís volando", "vai sair voando", "way overpowered"],
    ["necesitás", "você precisa de", "you need"],
    ["faltan", "faltam", "missing"],
    ["marea alta", "maré alta", "high tide"],
    ["Estimado por los modelos calibrados para las", "Estimado pelos modelos calibrados para as", "Estimated by the calibrated models for"],
    ["no medido. Medición en vivo:", "não medido. Medição ao vivo:", "not measured. Live measurement:"],
    ["estaciones Windguru", "estações Windguru", "Windguru stations"],
    // cartel del día
    ["Sin ventana buena", "Sem janela boa", "No good window"],
    ["Mejor de", "Melhor de", "Best"],
    ["Ideal de", "Ideal de", "Ideal"],
    ["kn máx", "kn máx", "kn max"],
    ["necesita", "precisa de", "needs"],
    ["pico a las", "pico às", "peak at"],
    ["Entra el viento", "Entra o vento", "Wind arrives"],
    ["Empieza a bajar", "Começa a cair", "Starts dropping"],
    ["todavía alcanza", "ainda dá", "still enough"],
    ["ya no alcanza", "já não dá", "not enough anymore"],
    ["se sostiene", "se mantém", "holds steady"],
    ["Entrá antes de", "Entre antes das", "Get in before"],
    ["así navegás 1 h hasta las", "para velejar 1 h até as", "to ride 1 h until"],
    ["1 h antes de que oscurezca", "1 h antes de escurecer", "1 h before dark"],
    ["Salí del agua", "Saia da água", "Get out of the water"],
    ["cae a", "cai para", "drops to"],
    ["se va la luz", "acaba a luz", "light fades"],
    ["Viento para tu equipo", "Vento para seu equipamento", "Wind for your gear"],
    ["No entra", "Não entra", "Not enough"],
    // ventanas
    ["Ventanas de tiempo", "Janelas de tempo", "Time windows"],
    ["El día cortado en tramos según el viento para tu equipo (marea alta = 1 kn menos) · 💨 viento al inicio→fin del tramo · r = ráfaga · 🌊 marea al inicio→fin · 🌧 lluvia.",
     "O dia dividido em trechos segundo o vento para seu equipamento (maré alta = 1 kn a menos) · 💨 vento no início→fim do trecho · r = rajada · 🌊 maré no início→fim · 🌧 chuva.",
     "The day split into blocks by wind for your gear (high tide = 1 kn less) · 💨 wind at start→end of block · r = gust · 🌊 tide at start→end · 🌧 rain."],
    ["Pasado, cambiá de tamaño de kite", "Sobrado, troque o tamanho do kite", "Overpowered, change kite size"],
    ["Flojo, esperá", "Fraco, espere", "Light, wait"],
    ["Salís volando", "Vai sair voando", "Way too much wind"],
    ["No sopla", "Sem vento", "No wind"],
    ["Justito", "No limite", "Marginal"],
    ["Bueno", "Bom", "Good"],
    ["Pasado", "Sobrado", "Overpowered"],
    ["Volando", "Voando", "Too much"],
    ["Flojo", "Fraco", "Light"],
    ["ráf.", "raj.", "gust"],
    ["ráf", "raj", "gust"],
    ["alta (−", "alta (−", "high (−"],
    ["· marea", "· maré", "· tide"],
    ["Viento hora por hora", "Vento hora a hora", "Wind hour by hour"],
    ["🌊 Marea del día", "🌊 Maré do dia", "🌊 Tide of the day"],
    ["no hay", "não há", "none"],
    ["nota", "nota", "score"],
    ["máx", "máx", "max"],
    // por qué
    ["Por qué te recomiendo este horario", "Por que recomendo este horário", "Why I recommend this time"],
    ["Por qué hoy no conviene", "Por que hoje não compensa", "Why today isn't worth it"],
    ["Viento fraco", "Vento fraco", "Wind too light"],
    ["Viento flojo", "Vento fraco", "Light wind"],
    ["Viento justito", "Vento no limite", "Marginal wind"],
    ["Viento bueno", "Vento bom", "Good wind"],
    ["Viento ideal", "Vento ideal", "Ideal wind"],
    ["Cambiá de tamaño de kite", "Troque o tamanho do kite", "Change kite size"],
    ["kn para tu equipo)", "kn para seu equipamento)", "kn for your gear)"],
    ["🌬️ Racheado: ráfagas de", "🌬️ Com rajadas: rajadas de", "🌬️ Gusty: gusts of"],
    ["🌬️ Ráfagas", "🌬️ Rajadas", "🌬️ Gusts"],
    ["kn: parejo", "kn: constante", "kn: steady"],
    ["🧭 Dirección", "🧭 Direção", "🧭 Direction"],
    ["side-shore, segura", "side-shore, segura", "side-shore, safe"],
    ["side-on, buena", "side-on, boa", "side-on, good"],
    ["offshore, peligrosa", "offshore, perigosa", "offshore, dangerous"],
    ["aceptable", "aceitável", "acceptable"],
    ["✅ Confianza alta: los modelos coinciden", "✅ Confiança alta: os modelos concordam", "✅ High confidence: models agree"],
    ["🟡 Confianza media:", "🟡 Confiança média:", "🟡 Medium confidence:"],
    ["kn entre modelos", "kn entre modelos", "kn between models"],
    ["🔴 Confianza baja: modelos muy distintos", "🔴 Confiança baixa: modelos muito diferentes", "🔴 Low confidence: models disagree"],
    ["↕️ Pleamar", "↕️ Preamar", "↕️ High tide"],
    ["se evita", "evitar", "avoided"],
    ["☀️ Sin lluvia", "☀️ Sem chuva", "☀️ No rain"],
    ["lluvia", "chuva", "rain"],
    ["🌊 Marea casi nula en este spot (Mediterráneo): no se tiene en cuenta", "🌊 Maré quase nula neste spot (Mediterrâneo): não é considerada", "🌊 Almost no tide at this spot (Mediterranean): ignored"],
    ["🌊 Marea alta", "🌊 Maré alta", "🌊 High tide"],
    ["🌊 Marea baja", "🌊 Maré baixa", "🌊 Low tide"],
    ["y bajando: más playa", "e baixando: mais praia", "and falling: more beach"],
    ["y estable", "e estável", "and steady"],
    ["y subiendo", "e subindo", "and rising"],
    ["poca playa y shore break", "pouca praia e shore break", "little beach and shore break"],
    ["🏝️ Laguna: agua plana, sin marea ni olas", "🏝️ Lagoa: água lisa, sem maré nem ondas", "🏝️ Lagoon: flat water, no tide or waves"],
    ["🏝️ Laguna: sin marea", "🏝️ Lagoa: sem maré", "🏝️ Lagoon: no tide"],
    // modelos y calibración
    ["Qué dice cada modelo", "O que diz cada modelo", "What each model says"],
    ["verás ~", "você verá ~", "you'll see ~"],
    ["Barras ya corregidas con la calibración. Las webs muestran el modelo crudo: por eso marcan menos.", "Barras já corrigidas com a calibração. Os sites mostram o modelo bruto: por isso marcam menos.", "Bars already corrected by calibration. Websites show the raw model: that's why they read lower."],
    ["Calibración con viento real", "Calibração com vento real", "Calibration with real wind"],
    ["Comparado con la estación", "Comparado com a estação", "Compared with station"],
    ["días (pronóstico de", "dias (previsão de", "days (forecast from"],
    ["día antes vs lo medido,", "dia antes vs o medido,", "day before vs measured,"],
    ["Se actualiza todos los días. Más acertado arriba (error después de corregir).", "Atualiza todos os dias. Mais certeiro em cima (erro depois de corrigir).", "Updated daily. Most accurate on top (error after correction)."],
    ["erra ±", "erra ±", "error ±"],
    ["crudo da", "bruto dá", "raw gives"],
    ["de menos", "a menos", "too low"],
    ["de más", "a mais", "too high"],
    ["Cada modelo ya se corrige con su propio factor (ej.", "Cada modelo já é corrigido com seu próprio fator (ex.", "Each model is corrected with its own factor (e.g."],
    ["Spot sin calibración propia todavía: corrección general ×", "Spot ainda sem calibração própria: correção geral ×", "Spot without its own calibration yet: general correction ×"],
    ["Consenso ponderado de", "Consenso ponderado de", "Weighted consensus of"],
    ["vía Open-Meteo, con corrección costera", "via Open-Meteo, com correção costeira", "via Open-Meteo, with coastal correction"],
    ["en el mar,", "no mar,", "at sea,"],
    ["en la laguna: está tierra adentro y el viento llega algo más débil, pero sin olas ni marea). Ideal personal = viento que tu kite necesita según tu peso. En el mar se penaliza la pleamar (poca playa y shore break) y el viento S/SO (offshore).",
     "na lagoa: fica terra adentro e o vento chega um pouco mais fraco, mas sem ondas nem maré). Ideal pessoal = vento que seu kite precisa segundo seu peso. No mar se penaliza a preamar (pouca praia e shore break) e o vento S/SO (offshore).",
     "at the lagoon: it's inland and the wind arrives a bit weaker, but no waves or tide). Personal ideal = wind your kite needs for your weight. At sea, high tide (little beach, shore break) and S/SW wind (offshore) are penalized."],
    ["JMA y CMA", "JMA e CMA", "JMA and CMA"],
    ["modelos:", "modelos:", "models:"],
    ["durante", "durante", "over"],
    ["peso", "peso", "weight"],
    ["ahora", "agora", "now"],
    ["mejor", "melhor", "best"],
    ["tu", "seu", "your"],
  ];
  const k = L == "pt" ? 1 : 2;
  const esc = s => s.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
  const letra = c => /[\p{L}]/u.test(c);
  const R = D.filter(x => x[0] != x[k]).sort((a, b) => b[0].length - a[0].length)
    .map(x => [new RegExp((letra(x[0][0]) ? "(?<![\\p{L}])" : "") + esc(x[0]) + (letra(x[0].slice(-1)) ? "(?![\\p{L}])" : ""), "gu"), x[k]]);
  const DIAS = { Dom: ["Dom", "Sun"], Lun: ["Seg", "Mon"], Mar: ["Ter", "Tue"], "Mié": ["Qua", "Wed"], Jue: ["Qui", "Thu"], Vie: ["Sex", "Fri"], "Sáb": ["Sáb", "Sat"] };
  const RUMBO = { SSO: "SSW", OSO: "WSW", SO: "SW", ONO: "WNW", NNO: "NNW", NO: "NW", O: "W" };
  function tr(s) {
    if (!s || !/[A-Za-zÁ-ú]/.test(s)) return s;
    const t = s.trim();
    if (t == "Hoy") return s.replace("Hoy", k == 1 ? "Hoje" : "Today");
    if (t == "Mañana") return s.replace("Mañana", k == 1 ? "Amanhã" : "Tomorrow");
    for (const [re, v] of R) s = s.replace(re, v);
    s = s.replace(/(?<![\p{L}])(Dom|Lun|Mar|Mié|Jue|Vie|Sáb)(?= \d)/gu, d => DIAS[d][k - 1])
      .replace(/(?<![\p{L}])Hoy(?= \d)/gu, k == 1 ? "Hoje" : "Today").replace(/(?<![\p{L}])HOY(?![\p{L}])/gu, k == 1 ? "HOJE" : "TODAY")
      .replace(/(?<![\p{L}])Mañana(?= \d)/gu, k == 1 ? "Amanhã" : "Tomorrow");
    if (k == 2) s = s.replace(/(?<![\p{L}])(SSO|OSO|SO|ONO|NNO|NO|O)(?![\p{L}])/gu, d => RUMBO[d]);
    return s;
  }
  window.tr = tr;
  const _p = window.prompt; window.prompt = (m, d) => _p(tr(m), d);
  const st = document.createElement("style");
  st.textContent = `.perf summary::after{content:" ▾ ${k == 1 ? "alterar" : "change"}"!important}.perf[open] summary::after{content:" ▴ ${k == 1 ? "fechar" : "close"}"!important}`;
  document.head.appendChild(st);
  let ocupado = false;
  function pasar(raiz) {
    if (raiz.nodeType == 3) { const v = tr(raiz.nodeValue); if (v != raiz.nodeValue) raiz.nodeValue = v; return }
    if (raiz.nodeType != 1 || raiz.tagName == "SCRIPT" || raiz.tagName == "STYLE") return;
    const w = document.createTreeWalker(raiz, NodeFilter.SHOW_TEXT); let n;
    while (n = w.nextNode()) { const p = n.parentElement; if (p && (p.tagName == "SCRIPT" || p.tagName == "STYLE")) continue; const v = tr(n.nodeValue); if (v != n.nodeValue) n.nodeValue = v }
    raiz.querySelectorAll && raiz.querySelectorAll("[placeholder],optgroup").forEach(e => {
      if (e.placeholder) { const v = tr(e.placeholder); if (v != e.placeholder) e.placeholder = v }
      if (e.label) { const v = tr(e.label); if (v != e.label) e.label = v }
    });
  }
  const obs = new MutationObserver(ms => {
    if (ocupado) return; ocupado = true;
    try { for (const m of ms) { if (m.type == "characterData") pasar(m.target); else m.addedNodes.forEach(pasar) } } finally { obs.takeRecords(); ocupado = false }
  });
  function arrancar() { pasar(document.body); obs.observe(document.body, { childList: true, subtree: true, characterData: true }) }
  if (document.body) arrancar(); else document.addEventListener("DOMContentLoaded", arrancar);
})();
