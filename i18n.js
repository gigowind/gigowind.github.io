// Idioma según el país de origen: portugués, español, francés, alemán, italiano, neerlandés; el resto → inglés.
// Traduce el texto ya dibujado (la app se escribe en español) con un diccionario: frases largas primero, palabras sueltas con borde.
(function () {
  const sinAc = s => (s || "").toLowerCase().normalize("NFD").replace(/[̀-ͯ]/g, "").trim();
  const HISP = /^(argentina|uruguay|chile|paraguay|bolivia|peru|ecuador|colombia|venezuela|mexico|espana|spain|cuba|panama|costa rica|nicaragua|honduras|guatemala|el salvador|republica dominicana|puerto rico)$/;
  function idioma() {
    let pais = "";
    try { const P = JSON.parse(localStorage.getItem("k_perfiles") || "{}"), A = localStorage.getItem("k_activo"); pais = (P[A] || {}).pais || ""; const el = (P[A] || {}).idioma; if (el) return el } catch (e) {}
    const p = sinAc(pais);
    if (p) return /^(brasil|brazil|bresil|brasilien|brasile|brazilie|portugal|portogallo|angola|mozambique|mocambique|cabo verde)$/.test(p) ? "pt" : HISP.test(p) ? "es"
      : /^(francia|france|frankreich|francia|frankrijk|belgica|belgique|belgium|luxemburgo|luxembourg|monaco|senegal|marruecos|maroc|tunez|tunisie|argelia|algerie|quebec)$/.test(p) ? "fr"
      : /^(alemania|germany|deutschland|allemagne|germania|duitsland|austria|osterreich|oesterreich|autriche|oostenrijk|suiza|suisse|schweiz|switzerland|svizzera|liechtenstein)$/.test(p) ? "de"
      : /^(italia|italy|italie|italien|italie|san marino)$/.test(p) ? "it"
      : /^(paises bajos|holanda|netherlands|nederland|holland|pays-bas|niederlande|olanda|paesi bassi)$/.test(p) ? "nl" : "en";
    const n = (navigator.language || "es").slice(0, 2);
    return ["pt", "en", "fr", "de", "it", "nl"].includes(n) ? n : "es";
  }
  const L = window.LANG = idioma();
  window.LOC = { es: "es-AR", pt: "pt-BR", en: "en-GB", fr: "fr-FR", de: "de-DE", it: "it-IT", nl: "nl-NL" }[L];
  document.documentElement.lang = L;
  // si cambia el país o el usuario y con eso el idioma, se recarga en el idioma nuevo
  document.addEventListener("change", e => { if (e.target && (e.target.id == "pais" || e.target.id == "perfil" || e.target.id == "idioma")) setTimeout(() => { if (idioma() != L) location.reload() }, 200) });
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
    ["Deporte", "Esporte", "Sport"],
    ["Idioma", "Idioma", "Language"],
    ["Automático (según país)", "Automático (pelo país)", "Automatic (by country)"],
    ["Elegí…", "Escolha…", "Choose…"],
    ["(iPhone más viejo: el botón", "(iPhone mais antigo: o botão", "(older iPhone: the"],
    ["abajo al medio, y bajá hasta el paso 4)", "embaixo no meio, e pule para o passo 3)", "button at the bottom center, then skip to step 3)"],
    ["Ver más ⌄", "Ver mais ⌄", "View More ⌄"],
    ["para abrir la lista completa", "para abrir a lista completa", "to open the full list"],
    ["➕ Agregar a inicio", "➕ Adicionar à Tela de Início", "➕ Add to Home Screen"],
    ["Dejá activado", "Deixe ativado", "Keep"],
    ["Abrir como app web", "Abrir como app web", "Open as Web App"],
    ["y tocá", "e toque em", "on and tap"],
    ["estación Bunker (en el spot)", "estação Bunker (no spot)", "Bunker station (at the spot)"],
    ["km del mar (", "km do mar (", "km from the sea ("],
    ["). En el spot el viento llega sin obstáculos: se multiplica ×", "). No spot o vento chega sem obstáculos: multiplica-se por ×", "). At the spot the wind has no obstacles: it's multiplied ×"],
    ["con edificios y árboles alrededor", "com prédios e árvores ao redor", "with buildings and trees around"],
    ["rodeado de selva", "cercada de mata", "surrounded by jungle"],
    ["pegado a la costa, en campo abierto", "colado à costa, em campo aberto", "right on the coast, in open ground"],
    ["México · Quintana Roo", "México · Quintana Roo", "Mexico · Quintana Roo"],
    ["con sol:", "com sol:", "daylight:"],
    ["La estación está a", "A estação fica a", "The station is"],
    ["km de este spot y a ~", "km deste spot e a ~", "km from this spot and ~"],
    ["km del mar, con edificios y árboles alrededor. En el spot el viento llega sin obstáculos: se multiplica ×", "km do mar, com prédios e árvores ao redor. No spot o vento chega sem obstáculos: multiplica-se por ×", "km from the sea, with buildings and trees around. At the spot the wind has no obstacles: it's multiplied ×"],
    ["Mejor momento", "Melhor momento", "Best time"],
    ["Pico de marea alta", "Pico da maré alta", "High tide peak"],
    ["Medición real actualizada", "Medição real atualizada", "Real measurement updated"],
    ["km del mar →", "km do mar →", "km from the sea →"],
    ["en el spot (mar abierto, sin obstáculos)", "no spot (mar aberto, sem obstáculos)", "at the spot (open sea, no obstacles)"],
    ["en el spot (laguna, más reparado)", "no spot (lagoa, mais abrigada)", "at the spot (lagoon, more sheltered)"],
    ["El aeropuerto mide una vez por hora.", "O aeroporto mede uma vez por hora.", "The airport measures once an hour."],
    ["Aeropuerto", "Aeroporto", "Airport"],
    ["Usá kite", "Use kite", "Use kite"],
    ["Usá wing", "Use wing", "Use wing"],
    ["seleccionado es", "selecionado é", "selected:"],
    ["AHORA", "AGORA", "NOW"],
    ["Kite recomendado", "Kite recomendado", "Recommended kite"],
    ["Wing recomendado", "Wing recomendada", "Recommended wing"],
    ["Viento", "Vento", "Wind"],
    ["Marea", "Maré", "Tide"],
    ["Ahora, con", "Agora, com", "Right now, with"],
    ["esperá a las", "espere até as", "wait until"],
    ["mucho viento", "muito vento", "too much wind"],
    ["Ahora, con tu", "Agora, com seu", "Right now, with your"],
    ["Ahora y hasta las", "Agora e até as", "Now until"],
    ["usá kite de", "use kite de", "use a kite of"],
    ["(se siente como", "(parece", "(feels like"],
    ["kn por marea alta)", "kn pela maré alta)", "kn at high tide)"],
    ["Andá a navegar", "Vai velejar", "Go ride"],
    ["estás pasado", "está sobrado", "you're overpowered"],
    ["no alcanza", "não dá", "not enough"],
    ["Usá kite de", "Use kite de", "Use a kite of"],
    ["Usá wing de", "Use wing de", "Use a wing of"],
    ["No alcanza", "Não dá", "Not enough"],
    ["(se siente como 1 kn menos por marea alta)", "(parece 1 nó a menos pela maré alta)", "(feels like 1 kn less at high tide)"],
    ["Tu kite de", "Seu kite de", "Your kite:"],
    ["Tu wing de", "Sua wing de", "Your wing:"],
    ["Andá con tu", "Vai com seu", "Go with your"],
    ["Cambiá a", "Troque para", "Switch to"],
    ["Con tu", "Com seu", "With your"],
    ["con tu", "com seu", "with your"],
    ["m estás pasado", "m você está sobrado", "m you're overpowered"],
    ["m no alcanza", "m não dá", "m isn't enough"],
    ["Mucho viento", "Muito vento", "Too much wind"],
    ["Viento flojo", "Vento fraco", "Light wind"],
    ["Detectamos que usás", "Detectamos que você usa", "We detected you're using"],
    ["Es un acceso directo en tu celu: no hace falta bajarte nada.", "É um atalho no seu celular: não precisa baixar nada.", "It's a shortcut on your phone: nothing to download."],
    ["Instalala en tu", "Instale no seu", "Install it on your"],
    ["Un solo toque:", "Um toque só:", "Just one tap:"],
    ["📲 Instalar ahora", "📲 Instalar agora", "📲 Install now"],
    ["Bajá un poco en el menú hasta ver", "Role um pouco o menu até ver", "Scroll down the menu a bit until you see"],
    ["y tocala", "e toque", "and tap it"],
    ["Tocala y elegí", "Toque e escolha", "Tap it and choose"],
    ["Estación de referencia", "Estação de referência", "Reference station"],
    ["Se actualiza una vez por hora.", "Atualiza uma vez por hora.", "Updated once an hour."],
    ["Salí antes del sunset", "Saia antes do pôr do sol", "Get out before sunset"],
    ["Pronóstico calibrado", "Previsão calibrada", "Calibrated forecast"],
    ["Medición real", "Medição real", "Real measurement"],
    ["Bajá a kite más chico", "Baixe para kite menor", "Go down to a smaller kite"],
    ["Bajá a wing más chico", "Baixe para wing menor", "Go down to a smaller wing"],
    ["Kite más chico", "Kite menor", "Smaller kite"],
    ["Wing más chico", "Wing menor", "Smaller wing"],
    ["Andá a navegar con tu", "Vai velejar com seu", "Go ride your"],
    ["Pedí kite más grande", "Peça kite maior", "Get a bigger kite"],
    ["Pedí wing más grande", "Peça wing maior", "Get a bigger wing"],
    ["Kite más grande", "Kite maior", "Bigger kite"],
    ["Wing más grande", "Wing maior", "Bigger wing"],
    ["Viento flojo (usá tu kite más grande)", "Vento fraco (use seu kite maior)", "Light wind (use your biggest kite)"],
    ["Kite recomendado", "Kite recomendado", "Recommended kite"],
    ["Medición real de las", "Medição real das", "Real measurement at"],
    ["Pronóstico calibrado para las", "Previsão calibrada para as", "Calibrated forecast for"],
    ["última medición real", "última medição real", "last real measurement"],
    ["Medida de hace", "Medido há", "Age:"],
    ["· hace", "· há", "·"],
    ["No sopla para navegar", "Sem vento para velejar", "Not enough wind to ride"],
    ["Grecia", "Grécia", "Greece"],
    ["Dodecaneso (Rodas, Kos, Kárpatos)", "Dodecaneso (Rodes, Kos, Cárpatos)", "Dodecanese (Rhodes, Kos, Karpathos)"],
    ["Cícladas", "Cíclades", "Cyclades"],
    ["Creta", "Creta", "Crete"],
    ["Egeo norte", "Egeu norte", "North Aegean"],
    ["Jónico y oeste", "Jônico e oeste", "Ionian & west"],
    ["Continente (Atenas, Peloponeso, Tesalónica)", "Continente (Atenas, Peloponeso, Tessalônica)", "Mainland (Athens, Peloponnese, Thessaloniki)"],
    ["Rodas", "Rodes", "Rhodes"],
    ["Kárpatos", "Cárpatos", "Karpathos"],
    ["Atenas", "Atenas", "Athens"],
    ["Tesalónica", "Tessalônica", "Thessaloniki"],
    ["📲 Instalar la app", "📲 Instalar o app", "📲 Install the app"],
    ["🔗 Compartir", "🔗 Compartilhar", "🔗 Share"],
    ["Pronóstico de viento para tu kite, gratis", "Previsão de vento para o seu kite, grátis", "Wind forecast for your kite, free"],
    ["Abrila en el navegador", "Abra no navegador", "Open it in the browser"],
    ["para poder instalarla:", "para poder instalar:", "to install it:"],
    ["Tocá", "Toque", "Tap"],
    ["arriba a la derecha", "no canto superior direito", "at the top right"],
    ["abajo a la derecha", "no canto inferior direito", "at the bottom right"],
    ["en la barra de abajo", "na barra de baixo", "in the bottom bar"],
    ["Elegí", "Escolha", "Choose"],
    ["Abrir en el navegador", "Abrir no navegador", "Open in browser"],
    ["Ahí tocá otra vez", "Ali toque de novo em", "Then tap again"],
    ["Instalar en iPhone", "Instalar no iPhone", "Install on iPhone"],
    ["Instalar en Android", "Instalar no Android", "Install on Android"],
    ["Instalar en Samsung", "Instalar no Samsung", "Install on Samsung"],
    ["(3 toques):", "(3 toques):", "(3 taps):"],
    ["Compartir ⬆️", "Compartilhar ⬆️", "Share ⬆️"],
    ["Compartir", "Compartilhar", "Share"],
    ["(cuadrado con flecha ⬆️)", "(quadrado com seta ⬆️)", "(square with arrow ⬆️)"],
    ["➕ Agregar a pantalla de inicio", "➕ Adicionar à Tela de Início", "➕ Add to Home Screen"],
    ["(si no aparece, bajá en la lista)", "(se não aparecer, role a lista)", "(if you don't see it, scroll down)"],
    ["Agregar", "Adicionar", "Add"],
    ["Listo: el ícono de GigoWind queda en tu pantalla.", "Pronto: o ícone do GigoWind fica na sua tela.", "Done: the GigoWind icon is on your screen."],
    ["Agregar página a", "Adicionar página a", "Add page to"],
    ["Pantalla de inicio", "Tela inicial", "Home screen"],
    ["Instalar app", "Instalar app", "Install app"],
    ["Agregar a pantalla de inicio", "Adicionar à tela inicial", "Add to Home screen"],
    ["Instalar", "Instalar", "Install"],
    ["o", "ou", "or"],
    ["Elegí o creá tu usuario", "Escolha ou crie seu usuário", "Choose or create your user"],
    ["Pasado, cambiá de tamaño de wing", "Sobrado, troque o tamanho da wing", "Overpowered, change wing size"],
    ["Cambiá de tamaño de wing", "Troque o tamanho da wing", "Change wing size"],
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
    ["El día cortado en tramos según el viento para tu equipo · 💨 viento al inicio→fin del tramo · r = ráfaga · 🌊 marea al inicio→fin · 🌧 lluvia.",
     "O dia dividido em trechos segundo o vento para seu equipamento · 💨 vento no início→fim do trecho · r = rajada · 🌊 maré no início→fim · 🌧 chuva.",
     "The day split into blocks by wind for your gear · 💨 wind at start→end of block · r = gust · 🌊 tide at start→end · 🌧 rain."],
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
  // [francés, alemán, italiano, neerlandés] por frase en español; si falta, va la inglesa
  const X = {"Usá kite":["Prends le kite","Nimm Kite","Usa kite","Neem kite"],"Usá wing":["Prends la wing","Nimm Wing","Usa wing","Neem wing"],"seleccionado es":["sélectionné :","ausgewählt:","selezionato:","geselecteerd:"],"AHORA":["MAINTENANT","JETZT","ORA","NU"],"Wing recomendado":["Wing recommandée","Empfohlener Wing","Wing consigliata","Aanbevolen wing"],"Viento":["Vent","Wind","Vento","Wind"],"Marea":["Marée","Gezeiten","Marea","Getij"],"Ahora, con":["Maintenant, avec","Jetzt, mit","Ora, con","Nu, met"],"esperá a las":["attends","warte bis","aspetta le","wacht tot"],"mucho viento":["trop de vent","zu viel Wind","troppo vento","te veel wind"],"Ahora, con tu":["Maintenant, avec ton","Jetzt, mit deinem","Ora, con il tuo","Nu, met je"],"Ahora y hasta las":["Maintenant et jusqu'à","Jetzt bis","Ora e fino alle","Nu tot"],"usá kite de":["prends un kite de","nimm Kite","usa kite da","neem kite van"],"(se siente como":["(ressenti comme","(fühlt sich an wie","(si sente come","(voelt als"],"kn por marea alta)":["kn à marée haute)","kn bei Hochwasser)","kn con l'alta marea)","kn bij hoogwater)"],"Andá a navegar":["Va naviguer", "Ab aufs Wasser", "Vai in acqua", "Ga varen"],"estás pasado":["tu es surtoilé", "überpowert", "sei troppo potente", "overpowered"],"no alcanza":["ça ne suffit pas", "reicht nicht", "non basta", "niet genoeg"],"Usá kite de":["Prends un kite de", "Nimm Kite", "Usa kite da", "Neem kite van"],"Usá wing de":["Prends une wing de", "Nimm Wing", "Usa wing da", "Neem wing van"],"No alcanza":["Ça ne suffit pas", "Reicht nicht", "Non basta", "Niet genoeg"],"(se siente como 1 kn menos por marea alta)":["(ressenti 1 kn de moins à marée haute)","(fühlt sich bei Hochwasser 1 kn schwächer an)","(si sente 1 nodo in meno con l'alta marea)","(voelt als 1 kn minder bij hoogwater)"],"Tu kite de":["Ton kite de", "Dein Kite", "Il tuo kite da", "Je kite van"],"Tu wing de":["Ta wing de", "Dein Wing", "La tua wing da", "Je wing van"],"Andá con tu":["Vas-y avec ton", "Fahr mit deinem", "Vai con il tuo", "Ga met je"],"Cambiá a":["Passe à", "Wechsle auf", "Passa a", "Wissel naar"],"Con tu":["Avec ton", "Mit deinem", "Con il tuo", "Met je"],"con tu":["avec ton", "mit deinem", "con il tuo", "met je"],"m estás pasado":["m tu es surtoilé", "m bist du überpowert", "m sei troppo potente", "m ben je overpowered"],"m no alcanza":["m ça ne suffit pas", "m reicht nicht", "m non basta", "m is niet genoeg"],"Mucho viento":["Trop de vent", "Zu viel Wind", "Troppo vento", "Te veel wind"],"Viento flojo":["Vent faible", "Schwacher Wind", "Vento debole", "Zwakke wind"],"Salí antes del sunset":["Sors avant le coucher du soleil","Raus vor Sonnenuntergang","Esci prima del tramonto","Eruit voor zonsondergang"],"Pronóstico calibrado":["Prévision calibrée", "Kalibrierte Vorhersage", "Previsione calibrata", "Gekalibreerde voorspelling"],"Medición real":["Mesure réelle", "Echte Messung", "Misura reale", "Echte meting"],"Bajá a kite más chico":["Passe à un kite plus petit", "Nimm einen kleineren Kite", "Passa a un kite più piccolo", "Pak een kleinere kite"],"Bajá a wing más chico":["Passe à une wing plus petite", "Nimm einen kleineren Wing", "Passa a un wing più piccolo", "Pak een kleinere wing"],"Kite más chico":["Kite plus petit", "Kleinerer Kite", "Kite più piccolo", "Kleinere kite"],"Wing más chico":["Wing plus petite", "Kleinerer Wing", "Wing più piccolo", "Kleinere wing"],"Andá a navegar con tu":["Va naviguer avec ton", "Geh fahren mit deinem", "Vai a navigare con il tuo", "Ga varen met je"],"Pedí kite más grande":["Prends un kite plus grand", "Nimm einen größeren Kite", "Prendi un kite più grande", "Pak een grotere kite"],"Pedí wing más grande":["Prends une wing plus grande", "Nimm einen größeren Wing", "Prendi un wing più grande", "Pak een grotere wing"],"Kite más grande":["Kite plus grand", "Größerer Kite", "Kite più grande", "Grotere kite"],"Wing más grande":["Wing plus grande", "Größerer Wing", "Wing più grande", "Grotere wing"],"Viento flojo (usá tu kite más grande)":["Vent faible (prends ton plus grand kite)","Schwacher Wind (nimm deinen größten Kite)","Vento debole (usa il tuo kite più grande)","Zwakke wind (pak je grootste kite)"],"Detectamos que usás":["On a détecté que tu utilises","Erkannt: du nutzt","Abbiamo rilevato che usi","We zien dat je dit gebruikt:"],"Es un acceso directo en tu celu: no hace falta bajarte nada.":["C'est un raccourci sur ton téléphone : rien à télécharger.","Es ist eine Verknüpfung auf deinem Handy: nichts herunterladen.","È un collegamento sul tuo telefono: non devi scaricare nulla.","Het is een snelkoppeling op je telefoon: niets downloaden."],"Instalala en tu":["Installe-la sur ton","Installiere sie auf deinem","Installala sul tuo","Installeer hem op je"],"Un solo toque:":["Une seule touche :","Nur ein Tipp:","Un solo tocco:","Eén tik:"],"📲 Instalar ahora":["📲 Installer maintenant","📲 Jetzt installieren","📲 Installa ora","📲 Nu installeren"],"Bajá un poco en el menú hasta ver":["Descends un peu dans le menu jusqu'à voir","Scrolle im Menü etwas nach unten bis","Scorri un po' il menu fino a vedere","Scroll in het menu wat omlaag tot je ziet"],"y tocala":["et touche-la","und tippe darauf","e toccala","en tik erop"],"Tocala y elegí":["Touche-la et choisis","Tippe darauf und wähle","Toccala e scegli","Tik erop en kies"],"Kite recomendado":["Kite recommandé", "Empfohlener Kite", "Kite consigliato", "Aanbevolen kite"],"Medición real de las":["Mesure réelle de", "Echte Messung um", "Misura reale delle", "Echte meting van"],"Pronóstico calibrado para las":["Prévision calibrée pour", "Kalibrierte Vorhersage für", "Previsione calibrata per le", "Gekalibreerde voorspelling voor"],"última medición real":["dernière mesure réelle", "letzte echte Messung", "ultima misura reale", "laatste echte meting"],"Medida de hace":["Mesurée il y a", "Gemessen vor", "Misurata", "Gemeten"],"Estación de referencia":["Station de référence","Referenzstation","Stazione di riferimento","Referentiestation"],"Se actualiza una vez por hora.":["Mise à jour une fois par heure.","Einmal pro Stunde aktualisiert.","Si aggiorna una volta all'ora.","Eén keer per uur bijgewerkt."],"(iPhone más viejo: el botón":["(iPhone plus ancien : le bouton","(älteres iPhone: die Taste","(iPhone più vecchio: il pulsante","(ouder iPhone: de knop"],"abajo al medio, y bajá hasta el paso 4)":["en bas au milieu, puis passe à l'étape 3)","unten in der Mitte, dann weiter mit Schritt 3)","in basso al centro, poi passa al punto 3)","onderaan in het midden, ga dan naar stap 3)"],"Ver más ⌄":["Voir plus ⌄","Mehr anzeigen ⌄","Mostra altro ⌄","Meer weergeven ⌄"],"para abrir la lista completa":["pour ouvrir la liste complète","um die ganze Liste zu öffnen","per aprire l'elenco completo","om de hele lijst te openen"],"➕ Agregar a inicio":["➕ Sur l'écran d'accueil","➕ Zum Home-Bildschirm","➕ Aggiungi alla schermata Home","➕ Zet op beginscherm"],"Dejá activado":["Laisse activé","Lass aktiviert:","Lascia attivo","Laat aan:"],"Abrir como app web":["Ouvrir comme app web","Als Web-App öffnen","Apri come app web","Openen als webapp"],"y tocá":["et touche","und tippe auf","e tocca","en tik op"],"Medición real actualizada":["Mesure réelle mise à jour", "Echte Messung aktualisiert", "Misura reale aggiornata", "Echte meting bijgewerkt"],"km del mar →":["km de la mer →", "km vom Meer →", "km dal mare →", "km van zee →"],"en el spot (mar abierto, sin obstáculos)":["sur le spot (mer ouverte, sans obstacles)", "am Spot (offenes Meer, ohne Hindernisse)", "sullo spot (mare aperto, senza ostacoli)", "op de spot (open zee, geen obstakels)"],"en el spot (laguna, más reparado)":["sur le spot (lagune, plus abritée)", "am Spot (Lagune, geschützter)", "sullo spot (laguna, più riparata)", "op de spot (lagune, beschutter)"],"El aeropuerto mide una vez por hora.":["L'aéroport mesure une fois par heure.", "Der Flughafen misst einmal pro Stunde.", "L'aeroporto misura una volta all'ora.", "Het vliegveld meet één keer per uur."],"Aeropuerto":["Aéroport", "Flughafen", "Aeroporto", "Vliegveld"],"· hace":["· il y a", "· vor", "·", "·"],"estación Bunker (en el spot)": ["station Bunker (sur le spot)", "Station Bunker (am Spot)", "stazione Bunker (sullo spot)", "station Bunker (op de spot)"],"km del mar (":["km de la mer (","km vom Meer (","km dal mare (","km van zee ("],"). En el spot el viento llega sin obstáculos: se multiplica ×":["). Au spot le vent arrive sans obstacles : on multiplie ×","). Am Spot kommt der Wind ungebremst an: mal ×","). Allo spot il vento arriva senza ostacoli: si moltiplica ×","). Op de spot waait het zonder obstakels: maal ×"],"con edificios y árboles alrededor":["entourée de bâtiments et d'arbres","mit Gebäuden und Bäumen ringsum","con edifici e alberi intorno","met gebouwen en bomen rondom"],"rodeado de selva":["entourée de jungle","von Dschungel umgeben","circondata dalla giungla","omringd door jungle"],"pegado a la costa, en campo abierto":["au bord de la côte, en terrain dégagé","direkt an der Küste, auf freiem Feld","sulla costa, in campo aperto","vlak aan de kust, in open terrein"],"México · Quintana Roo":["Mexique · Quintana Roo","Mexiko · Quintana Roo","Messico · Quintana Roo","Mexico · Quintana Roo"],"con sol:":["heures de soleil :","bei Tageslicht:","con il sole:","bij daglicht:"],"La estación está a":["La station est à","Die Station liegt","La stazione è a","Het station ligt op"],"km de este spot y a ~":["km de ce spot et à ~","km von diesem Spot und ~","km da questo spot e a ~","km van deze spot en ~"],"km del mar, con edificios y árboles alrededor. En el spot el viento llega sin obstáculos: se multiplica ×":["km de la mer, entourée de bâtiments et d'arbres. Au spot le vent arrive sans obstacles : on multiplie ×","km vom Meer, mit Gebäuden und Bäumen ringsum. Am Spot kommt der Wind ungebremst an: mal ×","km dal mare, con edifici e alberi intorno. Allo spot il vento arriva senza ostacoli: si moltiplica ×","km van zee, met gebouwen en bomen rondom. Op de spot waait het zonder obstakels: maal ×"],"Mejor momento":["Meilleur moment","Beste Zeit","Momento migliore","Beste moment"],"Pico de marea alta":["Pic de marée haute","Hochwasser-Spitze","Picco di alta marea","Hoogwater-piek"],"No sopla para navegar":["Pas assez de vent pour naviguer","Zu wenig Wind zum Fahren","Non c'è vento per uscire","Te weinig wind om te varen"],"Grecia":["Grèce","Griechenland","Grecia","Griekenland"],"Dodecaneso (Rodas, Kos, Kárpatos)":["Dodécanèse (Rhodes, Kos, Karpathos)","Dodekanes (Rhodos, Kos, Karpathos)","Dodecaneso (Rodi, Kos, Karpathos)","Dodekanesos (Rhodos, Kos, Karpathos)"],"Cícladas":["Cyclades","Kykladen","Cicladi","Cycladen"],"Creta":["Crète","Kreta","Creta","Kreta"],"Egeo norte":["Égée du Nord","Nordägäis","Egeo settentrionale","Noord-Egeïsche Zee"],"Jónico y oeste":["Ionienne et ouest","Ionisches Meer & Westen","Ionio e ovest","Ionische Zee & west"],"Continente (Atenas, Peloponeso, Tesalónica)":["Continent (Athènes, Péloponnèse, Thessalonique)","Festland (Athen, Peloponnes, Thessaloniki)","Continente (Atene, Peloponneso, Salonicco)","Vasteland (Athene, Peloponnesos, Thessaloniki)"],"Rodas":["Rhodes","Rhodos","Rodi","Rhodos"],"Kárpatos":["Karpathos","Karpathos","Karpathos","Karpathos"],"Atenas":["Athènes","Athen","Atene","Athene"],"Tesalónica":["Thessalonique","Thessaloniki","Salonicco","Thessaloniki"],"📲 Instalar la app":["📲 Installer l'app","📲 App installieren","📲 Installa l'app","📲 App installeren"],"🔗 Compartir":["🔗 Partager","🔗 Teilen","🔗 Condividi","🔗 Delen"],"Pronóstico de viento para tu kite, gratis":["Prévisions de vent pour ton kite, gratuites","Windvorhersage für deinen Kite, kostenlos","Previsioni del vento per il tuo kite, gratis","Windverwachting voor je kite, gratis"],"Abrila en el navegador":["Ouvre-la dans le navigateur","Öffne sie im Browser","Aprila nel browser","Open hem in de browser"],"para poder instalarla:":["pour pouvoir l'installer :","um sie zu installieren:","per poterla installare:","om hem te installeren:"],"Tocá":["Touche","Tippe auf","Tocca","Tik op"],"arriba a la derecha":["en haut à droite","oben rechts","in alto a destra","rechtsboven"],"abajo a la derecha":["en bas à droite","unten rechts","in basso a destra","rechtsonder"],"en la barra de abajo":["dans la barre du bas","in der unteren Leiste","nella barra in basso","in de onderste balk"],"Elegí":["Choisis","Wähle","Scegli","Kies"],"Abrir en el navegador":["Ouvrir dans le navigateur","Im Browser öffnen","Apri nel browser","Openen in browser"],"Ahí tocá otra vez":["Puis touche à nouveau","Dann tippe erneut auf","Poi tocca di nuovo","Tik dan opnieuw op"],"Instalar en iPhone":["Installer sur iPhone","Auf dem iPhone installieren","Installa su iPhone","Installeren op iPhone"],"Instalar en Android":["Installer sur Android","Auf Android installieren","Installa su Android","Installeren op Android"],"Instalar en Samsung":["Installer sur Samsung","Auf Samsung installieren","Installa su Samsung","Installeren op Samsung"],"(3 toques):":["(3 touches) :","(3 Tipps):","(3 tocchi):","(3 tikken):"],"Compartir ⬆️":["Partager ⬆️","Teilen ⬆️","Condividi ⬆️","Delen ⬆️"],"Compartir":["Partager","Teilen","Condividi","Delen"],"(cuadrado con flecha ⬆️)":["(carré avec flèche ⬆️)","(Quadrat mit Pfeil ⬆️)","(quadrato con freccia ⬆️)","(vierkant met pijl ⬆️)"],"➕ Agregar a pantalla de inicio":["➕ Sur l'écran d'accueil","➕ Zum Home-Bildschirm","➕ Aggiungi alla schermata Home","➕ Zet op beginscherm"],"(si no aparece, bajá en la lista)":["(si tu ne le vois pas, descends dans la liste)","(falls nicht sichtbar, nach unten scrollen)","(se non compare, scorri in basso)","(niet te zien? scroll omlaag)"],"Agregar":["Ajouter","Hinzufügen","Aggiungi","Voeg toe"],"Listo: el ícono de GigoWind queda en tu pantalla.":["C'est fait : l'icône GigoWind est sur ton écran.","Fertig: das GigoWind-Symbol ist auf deinem Bildschirm.","Fatto: l'icona di GigoWind è sulla tua schermata.","Klaar: het GigoWind-icoon staat op je scherm."],"Agregar página a":["Ajouter la page à","Seite hinzufügen zu","Aggiungi pagina a","Pagina toevoegen aan"],"Pantalla de inicio":["Écran d'accueil","Startbildschirm","Schermata Home","Startscherm"],"Instalar app":["Installer l'app","App installieren","Installa app","App installeren"],"Agregar a pantalla de inicio":["Ajouter à l'écran d'accueil","Zum Startbildschirm hinzufügen","Aggiungi a schermata Home","Toevoegen aan startscherm"],"Instalar":["Installer","Installieren","Installa","Installeren"],"o":["ou","oder","o","of"],"Elegí o creá tu usuario":["Choisis ou crée ton utilisateur","Wähle oder erstelle deinen Benutzer","Scegli o crea il tuo utente","Kies of maak je gebruiker"],"Idioma":["Langue","Sprache","Lingua","Taal"],"Automático (según país)":["Automatique (selon le pays)","Automatisch (nach Land)","Automatico (in base al paese)","Automatisch (op land)"],"Elegí…":["Choisis…","Wählen…","Scegli…","Kies…"],"Deporte":["Sport","Sportart","Sport","Sport"],"Pasado, cambiá de tamaño de wing":["Surtoilé, change de taille de wing","Überpowert, Winggröße wechseln","Troppo potente, cambia misura di wing","Overpowered, wissel van wingmaat"],"Cambiá de tamaño de wing":["Change de taille de wing","Winggröße wechseln","Cambia misura di wing","Wissel van wingmaat"],"Cargando pronóstico…":["Chargement des prévisions…","Vorhersage wird geladen…","Caricamento previsioni…","Verwachting laden…"],"No se pudo bajar el pronóstico":["Impossible de télécharger les prévisions","Vorhersage konnte nicht geladen werden","Impossibile scaricare le previsioni","Kon de verwachting niet laden"],"Actualizado":["Mis à jour","Aktualisiert","Aggiornato","Bijgewerkt"],"Usuario":["Utilisateur","Benutzer","Utente","Gebruiker"],"Apellido *":["Nom *","Nachname *","Cognome *","Achternaam *"],"País de origen *":["Pays d'origine *","Herkunftsland *","Paese d'origine *","Land van herkomst *"],"tu apellido":["ton nom","dein Nachname","il tuo cognome","je achternaam"],"ej. Argentina":["ex. France","z. B. Deutschland","es. Italia","bv. Nederland"],"Peso (kg)":["Poids (kg)","Gewicht (kg)","Peso (kg)","Gewicht (kg)"],"Equipo":["Matériel","Ausrüstung","Attrezzatura","Uitrusting"],"Otro wing / genérico":["Autre wing / générique","Anderer Wing / generisch","Altra wing / generica","Andere wing / algemeen"],"Otro / genérico":["Autre / générique","Anderer / generisch","Altro / generico","Andere / algemeen"],"Líneas (m)":["Lignes (m)","Leinen (m)","Linee (m)","Lijnen (m)"],"Arranco con (kn)":["Je pars avec (kn)","Ich starte ab (kn)","Parto con (kn)","Ik start vanaf (kn)"],"Sobrado con (kn)":["Surtoilé à (kn)","Überpowert ab (kn)","Troppo potente a (kn)","Overpowered bij (kn)"],"Tu nombre, apellido, país y equipo se guardan para las estadísticas de la app.":["Ton prénom, nom, pays et matériel sont enregistrés pour les statistiques de l'app.","Dein Name, Nachname, Land und Ausrüstung werden für die App-Statistik gespeichert.","Nome, cognome, paese e attrezzatura vengono salvati per le statistiche dell'app.","Je naam, achternaam, land en uitrusting worden bewaard voor de statistieken van de app."],"＋ Nuevo usuario…":["＋ Nouvel utilisateur…","＋ Neuer Benutzer…","＋ Nuovo utente…","＋ Nieuwe gebruiker…"],"✕ Borrar":["✕ Supprimer","✕ Löschen","✕ Elimina","✕ Verwijderen"],"Nombre del nuevo usuario":["Nom du nouvel utilisateur","Name des neuen Benutzers","Nome del nuovo utente","Naam van de nieuwe gebruiker"],"Mi perfil":["Mon profil","Mein Profil","Il mio profilo","Mijn profiel"],"rango":["plage","Bereich","intervallo","bereik"],"líneas":["lignes","Leinen","linee","lijnen"],"Brasil · Ceará · Fortaleza y oeste":["Brésil · Ceará · Fortaleza et ouest","Brasilien · Ceará · Fortaleza & Westen","Brasile · Ceará · Fortaleza e ovest","Brazilië · Ceará · Fortaleza & west"],"Brasil · Ceará · Jericoacoara":["Brésil · Ceará · Jericoacoara","Brasilien · Ceará · Jericoacoara","Brasile · Ceará · Jericoacoara","Brazilië · Ceará · Jericoacoara"],"Brasil · Ceará · Litoral este":["Brésil · Ceará · Côte est","Brasilien · Ceará · Ostküste","Brasile · Ceará · Costa est","Brazilië · Ceará · Oostkust"],"España · Cataluña":["Espagne · Catalogne","Spanien · Katalonien","Spagna · Catalogna","Spanje · Catalonië"],"📲 Cómo instalarla / compartirla":["📲 Comment l'installer / la partager","📲 Installieren / teilen","📲 Come installarla / condividerla","📲 Installeren / delen"],"Viento ahora (mapa)":["Vent maintenant (carte)","Wind jetzt (Karte)","Vento ora (mappa)","Wind nu (kaart)"],"Viento ahora":["Vent maintenant","Wind jetzt","Vento ora","Wind nu"],"Marea ahora":["Marée maintenant","Gezeiten jetzt","Marea ora","Getij nu"],"subiendo":["montante","steigend","in salita","opkomend"],"bajando":["descendante","fallend","in discesa","afgaand"],"Para tu":["Pour ton","Für deinen","Per il tuo","Voor je"],"No sopla, cambiá de plan":["Pas de vent, change de plan","Kein Wind, plan was anderes","Niente vento, cambia programma","Geen wind, ander plan"],"Esperá que sople un poco más":["Attends un peu plus de vent","Warte auf etwas mehr Wind","Aspetta un po' più di vento","Wacht op wat meer wind"],"Vas a andar justito":["Ça va passer tout juste","Reicht gerade so","Andrai appena appena","Je komt net op gang"],"Metete que sopla":["Vas-y, ça souffle","Rein, es weht","Entra, soffia","Ga erop, het waait"],"Usá kite de":["Kite de","Nimm Kite","Usa kite da","Neem kite"],"Usá wing de":["Wing de","Nimm Wing","Usa wing da","Neem wing"],"estás pasado":["tu es surtoilé","überpowert","troppo potente","overpowered"],"salís volando":["tu vas t'envoler","viel zu viel Wind","voli via","veel te veel wind"],"necesitás":["il te faut","du brauchst","ti servono","je hebt nodig"],"faltan":["il manque","fehlen","mancano","tekort"],"marea alta":["marée haute","Hochwasser","alta marea","hoogwater"],"Estimado por los modelos calibrados para las":["Estimé par les modèles calibrés pour","Geschätzt von den kalibrierten Modellen für","Stimato dai modelli calibrati per le","Geschat door de gekalibreerde modellen voor"],"no medido. Medición en vivo:":["non mesuré. Mesure en direct :","nicht gemessen. Live-Messung:","non misurato. Misura in diretta:","niet gemeten. Live meting:"],"estaciones Windguru":["stations Windguru","Windguru-Stationen","stazioni Windguru","Windguru-stations"],"Sin ventana buena":["Pas de bon créneau","Kein gutes Zeitfenster","Nessuna finestra buona","Geen goed tijdvak"],"Mejor de":["Meilleur","Am besten","Migliore","Beste"],"Ideal de":["Idéal","Ideal","Ideale","Ideaal"],"kn máx":["kn max","kn max","kn max","kn max"],"necesita":["il faut","braucht","servono","nodig"],"pico a las":["pic à","Spitze um","picco alle","piek om"],"Entra el viento":["Le vent arrive","Wind kommt","Arriva il vento","Wind komt op"],"Empieza a bajar":["Commence à baisser","Lässt nach","Inizia a calare","Begint af te nemen"],"todavía alcanza":["ça suffit encore","reicht noch","basta ancora","nog genoeg"],"ya no alcanza":["ça ne suffit plus","reicht nicht mehr","non basta più","niet meer genoeg"],"se sostiene":["se maintient","bleibt stabil","si mantiene","houdt aan"],"Entrá antes de":["Va à l'eau avant","Geh rein vor","Entra prima delle","Ga erin voor"],"así navegás 1 h hasta las":["pour naviguer 1 h jusqu'à","so fährst du 1 h bis","così navighi 1 h fino alle","zo vaar je 1 u tot"],"1 h antes de que oscurezca":["1 h avant la nuit","1 h vor Dunkelheit","1 h prima che faccia buio","1 u voor het donker"],"Salí del agua":["Sors de l'eau","Raus aus dem Wasser","Esci dall'acqua","Ga uit het water"],"cae a":["tombe à","fällt auf","scende a","zakt naar"],"se va la luz":["la lumière baisse","das Licht geht","se ne va la luce","het licht gaat"],"Viento para tu equipo":["Vent pour ton matériel","Wind für deine Ausrüstung","Vento per la tua attrezzatura","Wind voor je uitrusting"],"No entra":["Ça ne rentre pas","Reicht nicht","Non entra","Niet genoeg"],"Ventanas de tiempo":["Créneaux horaires","Zeitfenster","Finestre orarie","Tijdvakken"],"El día cortado en tramos según el viento para tu equipo · 💨 viento al inicio→fin del tramo · r = ráfaga · 🌊 marea al inicio→fin · 🌧 lluvia.":["La journée découpée en créneaux selon le vent pour ton matériel · 💨 vent début→fin · r = rafale · 🌊 marée début→fin · 🌧 pluie.","Der Tag in Abschnitte nach Wind für deine Ausrüstung geteilt · 💨 Wind Anfang→Ende · r = Böe · 🌊 Gezeiten Anfang→Ende · 🌧 Regen.","La giornata divisa in fasce secondo il vento per la tua attrezzatura · 💨 vento inizio→fine · r = raffica · 🌊 marea inizio→fine · 🌧 pioggia.","De dag in blokken verdeeld op wind voor je uitrusting · 💨 wind begin→eind · r = vlaag · 🌊 getij begin→eind · 🌧 regen."],"Pasado, cambiá de tamaño de kite":["Surtoilé, change de taille de kite","Überpowert, Kitegröße wechseln","Troppo potente, cambia misura di kite","Overpowered, wissel van kitemaat"],"Flojo, esperá":["Faible, attends","Schwach, warte","Debole, aspetta","Zwak, wacht"],"Salís volando":["Tu vas t'envoler","Viel zu viel Wind","Voli via","Veel te veel wind"],"No sopla":["Pas de vent","Kein Wind","Niente vento","Geen wind"],"Justito":["Juste","Knapp","Al limite","Krap"],"Bueno":["Bon","Gut","Buono","Goed"],"Pasado":["Surtoilé","Überpowert","Troppo","Overpowered"],"Volando":["Trop","Zu viel","Troppo forte","Te veel"],"Flojo":["Faible","Schwach","Debole","Zwak"],"ráf.":["raf.","Böe","raff.","vlaag"],"ráf":["raf","Böe","raff","vlaag"],"alta (−":["haute (−","hoch (−","alta (−","hoog (−"],"· marea":["· marée","· Gezeiten","· marea","· getij"],"Viento hora por hora":["Vent heure par heure","Wind Stunde für Stunde","Vento ora per ora","Wind per uur"],"🌊 Marea del día":["🌊 Marée du jour","🌊 Gezeiten heute","🌊 Marea del giorno","🌊 Getij van de dag"],"no hay":["aucun","keins","nessuna","geen"],"nota":["note","Note","voto","score"],"máx":["max","max","max","max"],"Por qué te recomiendo este horario":["Pourquoi je recommande ce créneau","Warum ich diese Zeit empfehle","Perché ti consiglio questo orario","Waarom ik deze tijd aanraad"],"Por qué hoy no conviene":["Pourquoi ça ne vaut pas le coup aujourd'hui","Warum es sich heute nicht lohnt","Perché oggi non conviene","Waarom het vandaag niet loont"],"Viento fraco":["Vent trop faible","Zu wenig Wind","Vento troppo debole","Te weinig wind"],"Viento flojo":["Vent faible","Schwacher Wind","Vento debole","Zwakke wind"],"Viento justito":["Vent juste","Knapper Wind","Vento al limite","Krappe wind"],"Viento bueno":["Bon vent","Guter Wind","Vento buono","Goede wind"],"Viento ideal":["Vent idéal","Idealer Wind","Vento ideale","Ideale wind"],"Cambiá de tamaño de kite":["Change de taille de kite","Kitegröße wechseln","Cambia misura di kite","Wissel van kitemaat"],"kn para tu equipo)":["kn pour ton matériel)","kn für deine Ausrüstung)","kn per la tua attrezzatura)","kn voor je uitrusting)"],"🌬️ Racheado: ráfagas de":["🌬️ Rafaleux : rafales de","🌬️ Böig: Böen bis","🌬️ Rafficato: raffiche di","🌬️ Vlagerig: vlagen van"],"🌬️ Ráfagas":["🌬️ Rafales","🌬️ Böen","🌬️ Raffiche","🌬️ Vlagen"],"kn: parejo":["kn : régulier","kn: gleichmäßig","kn: costante","kn: constant"],"🧭 Dirección":["🧭 Direction","🧭 Richtung","🧭 Direzione","🧭 Richting"],"side-shore, segura":["side-shore, sûr","side-shore, sicher","side-shore, sicura","side-shore, veilig"],"side-on, buena":["side-on, bon","side-on, gut","side-on, buona","side-on, goed"],"offshore, peligrosa":["offshore, dangereux","offshore, gefährlich","offshore, pericolosa","offshore, gevaarlijk"],"aceptable":["acceptable","akzeptabel","accettabile","acceptabel"],"✅ Confianza alta: los modelos coinciden":["✅ Confiance élevée : les modèles concordent","✅ Hohe Sicherheit: Modelle stimmen überein","✅ Affidabilità alta: i modelli concordano","✅ Hoge zekerheid: modellen zijn het eens"],"🟡 Confianza media:":["🟡 Confiance moyenne :","🟡 Mittlere Sicherheit:","🟡 Affidabilità media:","🟡 Gemiddelde zekerheid:"],"kn entre modelos":["kn entre modèles","kn zwischen Modellen","kn tra modelli","kn tussen modellen"],"🔴 Confianza baja: modelos muy distintos":["🔴 Confiance faible : modèles très différents","🔴 Geringe Sicherheit: Modelle weichen ab","🔴 Affidabilità bassa: modelli molto diversi","🔴 Lage zekerheid: modellen verschillen sterk"],"↕️ Pleamar":["↕️ Pleine mer","↕️ Hochwasser","↕️ Alta marea","↕️ Hoogwater"],"se evita":["évitée","wird gemieden","evitata","vermeden"],"☀️ Sin lluvia":["☀️ Pas de pluie","☀️ Kein Regen","☀️ Niente pioggia","☀️ Geen regen"],"lluvia":["pluie","Regen","pioggia","regen"],"🌊 Marea casi nula en este spot (Mediterráneo): no se tiene en cuenta":["🌊 Marée quasi nulle ici (Méditerranée) : non prise en compte","🌊 Kaum Gezeiten hier (Mittelmeer): nicht berücksichtigt","🌊 Marea quasi nulla qui (Mediterraneo): non considerata","🌊 Bijna geen getij hier (Middellandse Zee): genegeerd"],"🌊 Marea alta":["🌊 Marée haute","🌊 Hochwasser","🌊 Alta marea","🌊 Hoogwater"],"🌊 Marea baja":["🌊 Marée basse","🌊 Niedrigwasser","🌊 Bassa marea","🌊 Laagwater"],"y bajando: más playa":["et descendante : plus de plage","und fallend: mehr Strand","e in discesa: più spiaggia","en afgaand: meer strand"],"y estable":["et stable","und stabil","e stabile","en stabiel"],"y subiendo":["et montante","und steigend","e in salita","en opkomend"],"poca playa y shore break":["peu de plage et shore break","wenig Strand und Shorebreak","poca spiaggia e shore break","weinig strand en shorebreak"],"🏝️ Laguna: agua plana, sin marea ni olas":["🏝️ Lagune : eau plate, sans marée ni vagues","🏝️ Lagune: Flachwasser, keine Gezeiten oder Wellen","🏝️ Laguna: acqua piatta, niente marea né onde","🏝️ Lagune: vlak water, geen getij of golven"],"🏝️ Laguna: sin marea":["🏝️ Lagune : sans marée","🏝️ Lagune: keine Gezeiten","🏝️ Laguna: niente marea","🏝️ Lagune: geen getij"],"Qué dice cada modelo":["Ce que dit chaque modèle","Was jedes Modell sagt","Cosa dice ogni modello","Wat elk model zegt"],"verás ~":["tu verras ~","du siehst ~","vedrai ~","je ziet ~"],"Barras ya corregidas con la calibración. Las webs muestran el modelo crudo: por eso marcan menos.":["Barres déjà corrigées par la calibration. Les sites montrent le modèle brut : c'est pourquoi ils indiquent moins.","Balken bereits kalibriert. Webseiten zeigen das Rohmodell: deshalb zeigen sie weniger.","Barre già corrette con la calibrazione. I siti mostrano il modello grezzo: per questo segnano meno.","Balken al gecorrigeerd met de kalibratie. Websites tonen het ruwe model: daarom geven ze minder aan."],"Calibración con viento real":["Calibration avec le vent réel","Kalibrierung mit echtem Wind","Calibrazione con vento reale","Kalibratie met echte wind"],"Comparado con la estación":["Comparé avec la station","Verglichen mit der Station","Confrontato con la stazione","Vergeleken met station"],"días (pronóstico de":["jours (prévision de","Tage (Vorhersage vom","giorni (previsione del","dagen (verwachting van"],"día antes vs lo medido,":["jour avant vs mesuré,","Tag vorher vs gemessen,","giorno prima vs misurato,","dag ervoor vs gemeten,"],"Se actualiza todos los días. Más acertado arriba (error después de corregir).":["Mis à jour chaque jour. Le plus précis en haut (erreur après correction).","Täglich aktualisiert. Genaueste oben (Fehler nach Korrektur).","Si aggiorna ogni giorno. Più preciso in alto (errore dopo la correzione).","Dagelijks bijgewerkt. Nauwkeurigste bovenaan (fout na correctie)."],"erra ±":["erreur ±","Fehler ±","errore ±","fout ±"],"crudo da":["brut donne","roh ergibt","grezzo dà","ruw geeft"],"de menos":["en moins","zu wenig","in meno","te weinig"],"de más":["en trop","zu viel","in più","te veel"],"Cada modelo ya se corrige con su propio factor (ej.":["Chaque modèle est corrigé avec son propre facteur (ex.","Jedes Modell wird mit eigenem Faktor korrigiert (z. B.","Ogni modello è corretto con il proprio fattore (es.","Elk model wordt gecorrigeerd met een eigen factor (bv."],"Spot sin calibración propia todavía: corrección general ×":["Spot pas encore calibré : correction générale ×","Spot noch ohne eigene Kalibrierung: allgemeine Korrektur ×","Spot ancora senza calibrazione propria: correzione generale ×","Spot nog zonder eigen kalibratie: algemene correctie ×"],"Consenso ponderado de":["Consensus pondéré de","Gewichteter Konsens aus","Consenso ponderato di","Gewogen consensus van"],"vía Open-Meteo, con corrección costera":["via Open-Meteo, avec correction côtière","über Open-Meteo, mit Küstenkorrektur","via Open-Meteo, con correzione costiera","via Open-Meteo, met kustcorrectie"],"en el mar,":["en mer,","auf dem Meer,","in mare,","op zee,"],"en la laguna: está tierra adentro y el viento llega algo más débil, pero sin olas ni marea). Ideal personal = viento que tu kite necesita según tu peso. En el mar se penaliza la pleamar (poca playa y shore break) y el viento S/SO (offshore).":["sur la lagune : elle est dans les terres et le vent arrive un peu plus faible, mais sans vagues ni marée). Idéal personnel = vent dont ton kite a besoin selon ton poids. En mer, la pleine mer (peu de plage, shore break) et le vent S/SO (offshore) sont pénalisés.","in der Lagune: sie liegt im Landesinneren, der Wind ist etwas schwächer, aber ohne Wellen und Gezeiten). Persönliches Ideal = Wind, den dein Kite für dein Gewicht braucht. Auf dem Meer werden Hochwasser (wenig Strand, Shorebreak) und S/SW-Wind (offshore) abgewertet.","in laguna: è nell'entroterra e il vento arriva un po' più debole, ma senza onde né marea). Ideale personale = vento che serve al tuo kite in base al tuo peso. In mare si penalizzano l'alta marea (poca spiaggia, shore break) e il vento S/SO (offshore).","op de lagune: die ligt landinwaarts en de wind is iets zwakker, maar zonder golven of getij). Persoonlijk ideaal = wind die je kite nodig heeft voor je gewicht. Op zee tellen hoogwater (weinig strand, shorebreak) en Z/ZW-wind (offshore) negatief."],"JMA y CMA":["JMA et CMA","JMA und CMA","JMA e CMA","JMA en CMA"],"modelos:":["modèles :","Modelle:","modelli:","modellen:"],"durante":["pendant","über","durante","over"],"peso":["poids","Gewicht","peso","gewicht"],"ahora":["maintenant","jetzt","ora","nu"],"mejor":["meilleur","beste","migliore","beste"],"tu":["ton","dein","il tuo","je"]};
  const IX = { fr: 0, de: 1, it: 2, nl: 3 }[L];
  D.forEach(x => { x[3] = L == "pt" ? x[1] : L == "en" || IX == null ? x[2] : (X[x[0]] || [])[IX] || x[2] });
  const k = 3;
  const esc = s => s.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
  const letra = c => /[\p{L}]/u.test(c);
  // una sola pasada: cada frase se traduce una vez (lo ya traducido no se vuelve a tocar)
  const F = D.filter(x => x[0] != x[k]).sort((a, b) => b[0].length - a[0].length), M = new Map(F.map(x => [x[0], x[k]]));
  const R = new RegExp(F.map(x => (letra(x[0][0]) ? "(?<![\\p{L}])" : "") + esc(x[0]) + (letra(x[0].slice(-1)) ? "(?![\\p{L}])" : "")).join("|"), "gu");
  const W = { pt: ["Dom", "Seg", "Ter", "Qua", "Qui", "Sex", "Sáb", "Hoje", "Amanhã", "HOJE", "alterar", "fechar"], en: ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Today", "Tomorrow", "TODAY", "change", "close"],
    fr: ["Dim", "Lun", "Mar", "Mer", "Jeu", "Ven", "Sam", "Auj.", "Demain", "AUJOURD'HUI", "modifier", "fermer"], de: ["So", "Mo", "Di", "Mi", "Do", "Fr", "Sa", "Heute", "Morgen", "HEUTE", "ändern", "schließen"],
    it: ["Dom", "Lun", "Mar", "Mer", "Gio", "Ven", "Sab", "Oggi", "Domani", "OGGI", "cambia", "chiudi"], nl: ["Zo", "Ma", "Di", "Wo", "Do", "Vr", "Za", "Vandaag", "Morgen", "VANDAAG", "wijzig", "sluit"] }[L];
  const DIAS = { Dom: 0, Lun: 1, Mar: 2, "Mié": 3, Jue: 4, Vie: 5, "Sáb": 6 };
  const RUMBO = { SSO: "SSW", OSO: "WSW", SO: "SW", ONO: "WNW", NNO: "NNW", NO: "NW", O: "W" };
  function tr(s) {
    if (!s || !/[A-Za-zÁ-ú]/.test(s)) return s;
    const t = s.trim();
    if (t == "Hoy") return s.replace("Hoy", W[7]);
    if (t == "Mañana") return s.replace("Mañana", W[8]);
    s = s.replace(R, m => M.get(m) ?? m);
    s = s.replace(/(?<![\p{L}])(Dom|Lun|Mar|Mié|Jue|Vie|Sáb)(?= \d)/gu, d => W[DIAS[d]])
      .replace(/(?<![\p{L}])Hoy(?= \d)/gu, W[7]).replace(/(?<![\p{L}])HOY(?![\p{L}])/gu, W[9])
      .replace(/(?<![\p{L}])Mañana(?= \d)/gu, W[8]);
    if (/en|de|nl/.test(L)) s = s.replace(/(?<![\p{L}])(SSO|OSO|SO|ONO|NNO|NO|O)(?![\p{L}])/gu, d => RUMBO[d]);
    return s;
  }
  window.tr = tr;
  const _p = window.prompt; window.prompt = (m, d) => _p(tr(m), d);
  const st = document.createElement("style");
  st.textContent = `.perf summary::after{content:" ▾ ${W[10]}"!important}.perf[open] summary::after{content:" ▴ ${W[11]}"!important}`;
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
