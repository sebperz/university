(function () {
  'use strict';

  const CASOS = window.CASOS || [];
  const app = document.getElementById('app');
  const toastEl = document.getElementById('toast');

  const FAMILIAS = ['perfil', 'tiempo', 'contenido', 'red', 'plataforma', 'contexto'];

  const NOMBRE_FAMILIA = {
    perfil: 'Perfil',
    tiempo: 'Tiempo',
    contenido: 'Contenido',
    red: 'Red',
    plataforma: 'Plataforma',
    contexto: 'Contexto'
  };

  const DESC_FAMILIA = {
    perfil: 'Quién dice ser y qué tan verificable es.',
    tiempo: 'Cuándo publica y a qué ritmo.',
    contenido: 'Qué dice y cuánto se repite.',
    red: 'Con quién se conecta y quién le responde.',
    plataforma: 'Cómo publica y qué huella deja.',
    contexto: 'Para qué aparece y a quién beneficia.'
  };

  const ETIQUETA = {
    operada: 'Operada',
    humana: 'Humana',
    'no-concluyente': 'No se puede saber'
  };

  const CLAVE_DIARIO = 'qed_diario_';
  const TONOS = {
    naranja: ['#3b3b3b', '#101010'],
    rojo: ['#3b3b3b', '#101010'],
    azul: ['#3b3b3b', '#101010'],
    verde: ['#3b3b3b', '#101010'],
    morado: ['#3b3b3b', '#101010'],
    gris: ['#4a4a4a', '#1a1a1a']
  };

  let estado = { vista: 'inicio' };
  let toastTimer = null;
  let avatarSeq = 0;

  /* ---------- utilidades ---------- */

  function pad3(n) {
    return String(n).padStart(3, '0');
  }

  function pad2(n) {
    return String(n).padStart(2, '0');
  }

  function num(n) {
    return Number(n).toLocaleString('es-CO');
  }

  function fechaLocal(d) {
    const f = d || new Date();
    return f.getFullYear() + '-' + String(f.getMonth() + 1).padStart(2, '0') + '-' + String(f.getDate()).padStart(2, '0');
  }

  function hash(texto) {
    let h = 2166136261;
    for (let i = 0; i < texto.length; i++) {
      h ^= texto.charCodeAt(i);
      h = Math.imul(h, 16777619);
    }
    return h >>> 0;
  }

  function barajar(lista) {
    const a = lista.slice();
    for (let i = a.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      const tmp = a[i];
      a[i] = a[j];
      a[j] = tmp;
    }
    return a;
  }

  function numeroDelDia() {
    const hoy = new Date();
    const inicio = Date.UTC(2026, 0, 1);
    const actual = Date.UTC(hoy.getFullYear(), hoy.getMonth(), hoy.getDate());
    return Math.max(1, Math.floor((actual - inicio) / 86400000) + 1);
  }

  function casoDelDia() {
    const idx = hash(fechaLocal()) % CASOS.length;
    return { caso: CASOS[idx], numero: numeroDelDia() };
  }

  function claveHoy() {
    return CLAVE_DIARIO + fechaLocal();
  }

  function leerDiario() {
    try {
      const raw = localStorage.getItem(claveHoy());
      return raw ? JSON.parse(raw) : null;
    } catch (e) {
      return null;
    }
  }

  function guardarDiario(resultado) {
    try {
      localStorage.setItem(claveHoy(), JSON.stringify(resultado));
    } catch (e) {
      /* almacenamiento no disponible */
    }
  }

  function toast(mensaje) {
    if (!toastEl) return;
    toastEl.textContent = mensaje;
    toastEl.classList.add('visible');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(function () {
      toastEl.classList.remove('visible');
    }, 2600);
  }

  async function copiarTexto(texto) {
    try {
      await navigator.clipboard.writeText(texto);
      toast('Resultado copiado');
      return;
    } catch (e) {
      /* intentar método antiguo */
    }
    try {
      const ta = document.createElement('textarea');
      ta.value = texto;
      ta.setAttribute('readonly', '');
      ta.style.position = 'fixed';
      ta.style.opacity = '0';
      document.body.appendChild(ta);
      ta.select();
      document.execCommand('copy');
      document.body.removeChild(ta);
      toast('Resultado copiado');
    } catch (e) {
      toast('No se pudo copiar. Selecciona el texto manualmente.');
    }
  }

  /* ---------- piezas visuales ---------- */

  function avatarHTML(perfil) {
    const par = TONOS[perfil.tono] || TONOS.gris;
    const id = 'av' + (++avatarSeq);
    let figura;

    if (perfil.avatar === 'logo') {
      figura = '<path d="M50 21l23 10v18c0 15-9 26-23 31-14-5-23-16-23-31V31z" fill="rgba(255,255,255,.9)"/>';
    } else if (perfil.avatar === 'paisaje') {
      figura = '<circle cx="70" cy="34" r="8" fill="rgba(255,255,255,.85)"/><path d="M12 80l22-28 14 18 12-14 28 24z" fill="rgba(255,255,255,.85)"/>';
    } else {
      figura = '<circle cx="50" cy="37" r="15" fill="rgba(255,255,255,.9)"/><path d="M20 93c0-17 13-31 30-31s30 14 30 31z" fill="rgba(255,255,255,.9)"/>';
    }

    return '<svg class="avatar" viewBox="0 0 100 100" role="img" aria-label="Avatar simulado">' +
      '<defs><linearGradient id="' + id + '" x1="0" y1="0" x2="1" y2="1">' +
      '<stop stop-color="' + par[0] + '"/><stop offset="1" stop-color="' + par[1] + '"/>' +
      '</linearGradient></defs>' +
      '<rect width="100" height="100" fill="url(#' + id + ')"/>' + figura + '</svg>';
  }

  function barrasHTML(valores) {
    const max = Math.max.apply(null, valores) || 1;
    let html = '<div class="barras" aria-hidden="true">';
    for (let i = 0; i < valores.length; i++) {
      const alto = Math.max(4, Math.round((valores[i] / max) * 100));
      const clase = (i >= 0 && i <= 5) ? ' noche' : '';
      html += '<span class="barra' + clase + '" style="height:' + alto + '%"></span>';
    }
    html += '</div><div class="barras-eje"><span>0h</span><span>6h</span><span>12h</span><span>18h</span><span>24h</span></div>';
    return html;
  }

  function metricasHTML(pares) {
    return '<div class="metricas">' + pares.map(function (p) {
      return '<div class="metrica"><span>' + p[0] + '</span><strong>' + p[1] + '</strong></div>';
    }).join('') + '</div>';
  }

  function miniCuadros(r) {
    const abiertas = r.detalle.filter(function (d) { return d.abierta; });
    let html = abiertas.map(function (d) {
      return '<span class="cuadro-mini ' + (d.correcto ? 'ok' : 'mal') + '">' + (d.correcto ? '✓' : '✗') + '</span>';
    }).join('');
    html += '<span class="cuadro-mini sep"></span>';
    html += '<span class="cuadro-mini ' + (r.veredictoAcierto ? 'ok' : 'mal') + '">' + (r.veredictoAcierto ? '✓' : '✗') + '</span>';
    return html;
  }

  /* ---------- vista: inicio ---------- */

  function vistaInicio() {
    const dia = casoDelDia();
    const guardado = leerDiario();
    const jugado = !!guardado;

    return '' +
      '<section class="vista inicio">' +
        '<header class="inicio-head">' +
          '<p class="kicker">Juego diario · Cúcuta</p>' +
          '<h1><span class="signo">¿</span>Será un bot<span class="signo">?</span></h1>' +
          '<p class="deck">Abre tres pistas. Mira las señales. Responde.</p>' +
          '<p class="meta-line">12 casos · 2 minutos · sin registro</p>' +
        '</header>' +

        '<div class="acciones-inicio">' +
          '<button class="btn btn-primario" data-action="' + (jugado ? 'ver-resultado' : 'jugar-diario') + '">' +
            (jugado ? 'Ver el resultado de hoy' : 'Jugar el caso de hoy') +
            ' <span class="btn-num">#' + pad3(dia.numero) + '</span>' +
          '</button>' +
          '<button class="btn btn-secundario" data-action="jugar-ilimitado">Ronda de 5</button>' +
        '</div>' +

        (jugado
          ? '<div class="estado-diario"><span>Caso #' + pad3(dia.numero) + ' completado</span><div class="mini-cuadros">' + miniCuadros(guardado) + '</div><button class="btn-texto reiniciar" data-action="reiniciar-diario">Reiniciar</button></div>'
          : '') +

        '<section class="seccion" id="como-jugar">' +
          '<h2>Cómo jugar</h2>' +
          '<ol class="pasos">' +
            '<li><span class="paso-num">01</span><div><strong>Abre tres pistas</strong><p>El perfil tiene seis. Solo puedes inspeccionar tres, así que elegir también es parte del juego.</p></div></li>' +
            '<li><span class="paso-num">02</span><div><strong>Juzga cada dato</strong><p>Para cada pista decides si es una señal de automatización o no. Recibes la explicación al instante.</p></div></li>' +
            '<li><span class="paso-num">03</span><div><strong>Da el veredicto</strong><p>Operada, humana o no se puede saber. La tercera opción también puntúa cuando la evidencia no alcanza.</p></div></li>' +
          '</ol>' +
          '<p class="aviso"><strong>Una señal no prueba nada por sí sola.</strong> El juego no detecta bots ni contenido generado por IA, y no acusa cuentas reales: entrena la lectura de patrones para decidir mejor qué compartir.</p>' +
        '</section>' +

        '<section class="seccion">' +
          '<h2>Las seis señales</h2>' +
          '<ul class="familias-lista">' +
            FAMILIAS.map(function (f) {
              return '<li><strong>' + NOMBRE_FAMILIA[f] + '</strong><span>' + DESC_FAMILIA[f] + '</span></li>';
            }).join('') +
          '</ul>' +
        '</section>' +

        '<p class="nota-final">Todos los perfiles son simulados con fines educativos. Ninguna cuenta real es señalada.</p>' +
      '</section>';
  }

  /* ---------- vista: juego ---------- */

  function perfilHTML(c) {
    const p = c.perfil;
    return '' +
      '<aside class="perfil">' +
        '<div class="perfil-top">' +
          avatarHTML(p) +
          '<div class="perfil-id"><h2>' + p.nombre + '</h2><p class="handle">' + p.handle + '</p></div>' +
        '</div>' +
        '<p class="bio">' + (p.bio || 'Sin biografía.') + '</p>' +
        '<p class="perfil-datos"><strong>' + num(p.posts) + '</strong> posts · <strong>' + num(p.seguidores) + '</strong> seguidores · sigue a <strong>' + num(p.siguiendo) + '</strong></p>' +
        '<p class="perfil-datos">Cuenta creada ' + p.creada + '.</p>' +
        '<p class="sello-simulado">Perfil simulado</p>' +
      '</aside>';
  }

  function tabHTML(t, i) {
    const abierta = estado.abiertas.indexOf(t.familia) !== -1;
    const juicio = estado.juicios[t.familia];
    const numero = pad2(i + 1);

    if (!abierta) {
      const bloqueada = estado.abiertas.length >= 3;
      return '' +
        '<li class="pista' + (bloqueada ? ' bloqueada' : '') + '">' +
          '<div class="pista-head">' +
            '<span class="pista-num">' + numero + '</span>' +
            '<span class="pista-texto"><span class="pista-fam">' + NOMBRE_FAMILIA[t.familia] + '</span><span class="pista-tit">' + t.titulo + '</span></span>' +
            '<button class="pista-abrir" data-action="abrir" data-family="' + t.familia + '" aria-label="Abrir pista: ' + t.titulo + '"' + (bloqueada ? ' disabled' : '') + '>' + (bloqueada ? '·' : '+') + '</button>' +
          '</div>' +
        '</li>';
    }

    return '' +
      '<li class="pista abierta' + (juicio ? (juicio.correcto ? ' acierto' : ' fallo') : '') + '">' +
        '<div class="pista-head">' +
          '<span class="pista-num">' + numero + '</span>' +
          '<span class="pista-texto"><span class="pista-fam">' + NOMBRE_FAMILIA[t.familia] + '</span><span class="pista-tit">' + t.titulo + '</span></span>' +
          (juicio ? '<span class="pista-estado ' + (juicio.correcto ? 'ok' : 'mal') + '">' + (juicio.correcto ? '✓' : '✗') + '</span>' : '') +
        '</div>' +
        '<div class="pista-body">' +
          '<p class="dato">' + t.dato + '</p>' +
          (t.metricas ? metricasHTML(t.metricas) : '') +
          (t.cita ? '<blockquote class="cita">«' + t.cita + '»</blockquote>' : '') +
          (t.barras ? barrasHTML(t.barras) : '') +
          (juicio ? feedbackHTML(t, juicio) : juicioHTML(t)) +
        '</div>' +
      '</li>';
  }

  function juicioHTML(t) {
    return '' +
      '<div class="juicio">' +
        '<p>¿Este dato es una señal de automatización?</p>' +
        '<div class="juicio-botones">' +
          '<button class="btn btn-si" data-action="juzgar" data-family="' + t.familia + '" data-value="si">Sí, es una señal</button>' +
          '<button class="btn btn-no" data-action="juzgar" data-family="' + t.familia + '" data-value="no">No lo es</button>' +
        '</div>' +
      '</div>';
  }

  function feedbackHTML(t, j) {
    const correcta = t.senal
      ? (t.fuerza === 'fuerte' ? 'Es una señal fuerte.' : 'Es una señal débil.')
      : 'No es una señal de automatización.';

    return '' +
      '<div class="feedback ' + (j.correcto ? 'ok' : 'mal') + '">' +
        '<p class="fb-head"><span class="fb-mark">' + (j.correcto ? '✓' : '✗') + '</span> ' + (j.correcto ? 'Bien leído' : 'No exactamente') + '</p>' +
        '<p class="fb-correcta">' + correcta + '</p>' +
        '<p>' + t.explica + '</p>' +
        '<p class="no-prueba"><strong>Lo que no prueba:</strong> ' + t.noPrueba + '</p>' +
      '</div>';
  }

  function veredictoHTML() {
    const juzgados = Object.keys(estado.juicios).length;
    const listo = juzgados >= 3;

    return '' +
      '<section class="vp ' + (listo ? 'listo' : '') + '" id="veredicto">' +
        '<div class="vp-head">' +
          '<div><p class="kicker">Paso final</p><h2>¿Qué es esta cuenta?</h2></div>' +
          '<span class="vp-contador">' + juzgados + '/3 pistas juzgadas</span>' +
        '</div>' +
        '<div class="vp-opciones">' +
          '<button class="vp-op" data-action="veredicto" data-value="operada"' + (listo ? '' : ' disabled') + '>' +
            '<span class="vp-titulo">Operada</span><span class="vp-desc">Automatizada o coordinada</span>' +
          '</button>' +
          '<button class="vp-op" data-action="veredicto" data-value="humana"' + (listo ? '' : ' disabled') + '>' +
            '<span class="vp-titulo">Humana</span><span class="vp-desc">Una persona real detrás</span>' +
          '</button>' +
          '<button class="vp-op" data-action="veredicto" data-value="no-concluyente"' + (listo ? '' : ' disabled') + '>' +
            '<span class="vp-titulo">No se puede saber</span><span class="vp-desc">La evidencia no alcanza</span>' +
          '</button>' +
        '</div>' +
        (listo ? '' : '<p class="vp-hint">Juzga las tres pistas para desbloquear el veredicto.</p>') +
      '</section>';
  }

  function vistaJuego() {
    const c = estado.caso;
    if (!c) return vistaInicio();

    const modo = estado.modo === 'diario'
      ? 'Caso del día #' + pad3(estado.numeroDiario)
      : 'Ronda · Caso ' + (estado.ronda.indice + 1) + ' de ' + estado.ronda.casos.length + ' · ' + c.foco;
    const listo = Object.keys(estado.juicios).length >= 3;

    let progreso = '';
    for (let i = 0; i < 3; i++) {
      progreso += '<span class="' + (i < estado.abiertas.length ? 'lleno' : '') + '"></span>';
    }

    return '' +
      '<section class="vista juego">' +
        '<div class="juego-top">' +
          '<button class="btn-volver" data-action="inicio">← Salir</button>' +
          '<span class="juego-modo">' + modo + '</span>' +
          '<div class="contador"><span>' + estado.abiertas.length + '/3 pistas</span><div class="progreso">' + progreso + '</div></div>' +
        '</div>' +
        '<div class="juego-grid">' +
          perfilHTML(c) +
          '<div class="juego-main">' +
            '<div class="instruccion">' +
              '<h2>Inspecciona el perfil</h2>' +
              '<p>Abre tres de las seis pistas. En cada una decide si el dato es una señal de automatización.</p>' +
            '</div>' +
            '<ol class="evidencias">' + c.tabs.map(tabHTML).join('') + '</ol>' +
            veredictoHTML() +
          '</div>' +
        '</div>' +
      '</section>';
  }

  /* ---------- vista: resultado ---------- */

  function cuadrosSenales(r) {
    return r.detalle.filter(function (d) { return d.abierta; }).map(function (d) {
      return '<span class="cuadro ' + (d.correcto ? 'ok' : 'mal') + '" title="' + (d.correcto ? 'Señal bien leída' : 'Señal mal leída') + '">' + (d.correcto ? '✓' : '✗') + '</span>';
    }).join('');
  }

  function cuadroVeredicto(r) {
    return '<span class="cuadro ' + (r.veredictoAcierto ? 'ok' : 'mal') + '" title="Veredicto">' + (r.veredictoAcierto ? '✓' : '✗') + '</span>';
  }

  function cuadrosResultado(r) {
    return cuadrosSenales(r) + '<span class="cuadro sep"></span>' + cuadroVeredicto(r);
  }

  function detalleHTML(d, i) {
    const correcta = d.senal
      ? (d.fuerza === 'fuerte' ? 'Señal fuerte' : 'Señal débil')
      : 'No es señal';
    const marca = d.abierta
      ? (d.correcto ? '<span class="rev-marca ok">✓</span>' : '<span class="rev-marca mal">✗</span>')
      : '<span class="rev-marca none">–</span>';
    const estadoTxt = d.abierta
      ? (d.correcto ? 'La leíste bien.' : 'La leíste mal.')
      : 'No la inspeccionaste.';

    return '' +
      '<details class="rev">' +
        '<summary>' +
          '<span class="rev-num">' + pad2(i + 1) + '</span>' +
          '<span class="rev-txt"><strong>' + NOMBRE_FAMILIA[d.familia] + '</strong><small>' + d.titulo + '</small></span>' +
          '<span class="rev-tag ' + (d.senal ? 'senal' : 'neutra') + '">' + correcta + '</span>' +
          marca +
        '</summary>' +
        '<div class="rev-body">' +
          '<p class="rev-estado">' + estadoTxt + '</p>' +
          '<p>' + d.explica + '</p>' +
          '<p class="no-prueba"><strong>Lo que no prueba:</strong> ' + d.noPrueba + '</p>' +
        '</div>' +
      '</details>';
  }

  function vistaResultado() {
    const r = estado.resultado;
    if (!r) return vistaInicio();

    const esIlimitado = estado.modo === 'ilimitado';
    const esUltimo = esIlimitado && estado.ronda && estado.ronda.indice === estado.ronda.casos.length - 1;
    const kicker = esIlimitado
      ? 'Ronda · caso ' + (estado.ronda.indice + 1) + ' de ' + estado.ronda.casos.length
      : 'Caso del día' + (r.numero ? ' #' + pad3(r.numero) : '');

    return '' +
      '<section class="vista resultado">' +
        '<div class="res-top">' +
          '<span class="kicker">' + kicker + '</span>' +
          '<button class="btn-volver" data-action="inicio">← Inicio</button>' +
        '</div>' +

        '<div class="res-hero ' + (r.veredictoAcierto ? 'ok' : 'mal') + '">' +
          '<p class="res-sello">' + (r.veredictoAcierto ? 'Veredicto correcto' : 'Veredicto incorrecto') + '</p>' +
          '<h1>' + ETIQUETA[r.veredictoElegido] + '</h1>' +
          '<p>' + (r.veredictoAcierto
            ? 'Bien leído. La evidencia alcanzaba para decidir.'
            : 'La respuesta correcta era <strong>' + ETIQUETA[r.veredictoCorrecto].toLowerCase() + '</strong>.') + '</p>' +
        '</div>' +

        '<div class="res-puntaje">' +
          '<div class="puntaje-grupo"><span class="puntaje-label">Señales</span><div class="cuadros">' + cuadrosSenales(r) + '</div></div>' +
          '<div class="puntaje-grupo"><span class="puntaje-label">Veredicto</span><div class="cuadros">' + cuadroVeredicto(r) + '</div></div>' +
          '<p><strong>' + r.aciertosSenales + '/3</strong> señales bien leídas</p>' +
        '</div>' +

        '<div class="res-share">' +
          '<button class="btn btn-primario" data-action="compartir">Compartir</button>' +
          '<button class="btn-texto" data-action="copiar">Copiar texto</button>' +
        '</div>' +

        '<section class="revision">' +
          '<div class="seccion-head">' +
            '<h2>Lo que había en el perfil</h2>' +
            '<p>Abre cada pista para ver la explicación y su límite.</p>' +
          '</div>' +
          r.detalle.map(detalleHTML).join('') +
        '</section>' +

        '<div class="res-cierre">' + r.cierre + '</div>' +

        '<div class="res-acciones">' +
          (esIlimitado
            ? '<button class="btn btn-primario" data-action="siguiente">' + (esUltimo ? 'Ver resumen de la ronda' : 'Siguiente caso') + '</button>'
            : '<button class="btn btn-primario" data-action="jugar-ilimitado">Jugar una ronda de 5</button>') +
          '<button class="btn-texto" data-action="inicio">Volver al inicio</button>' +
        '</div>' +
      '</section>';
  }

  /* ---------- vista: resumen de ronda ---------- */

  function vistaResumen() {
    const rs = estado.ronda.resultados;
    const veredictos = rs.filter(function (r) { return r.veredictoAcierto; }).length;
    const senales = rs.reduce(function (a, r) { return a + r.aciertosSenales; }, 0);

    return '' +
      '<section class="vista resumen">' +
        '<p class="kicker">Fin de la ronda</p>' +
        '<h1>' + veredictos + ' de ' + rs.length + '</h1>' +
        '<p class="resumen-sub">veredictos correctos · ' + senales + ' de ' + (rs.length * 3) + ' señales</p>' +

        '<div class="resumen-lista">' +
          rs.map(function (r, i) {
            return '<div class="resumen-fila">' +
              '<span class="resumen-num">' + (i + 1) + '</span>' +
              '<span class="resumen-titulo">' + r.titulo + '</span>' +
              '<span class="cuadros mini">' + cuadrosResultado(r) + '</span>' +
              '<span class="resumen-veredicto ' + (r.veredictoAcierto ? 'ok' : 'mal') + '"><span>' + ETIQUETA[r.veredictoElegido] + '</span>' +
                (r.veredictoAcierto ? '' : '<small>Era: ' + ETIQUETA[r.veredictoCorrecto] + '</small>') +
              '</span>' +
            '</div>';
          }).join('') +
        '</div>' +

        '<div class="res-share">' +
          '<button class="btn btn-primario" data-action="compartir">Compartir ronda</button>' +
          '<button class="btn-texto" data-action="copiar">Copiar texto</button>' +
        '</div>' +

        '<div class="res-acciones">' +
          '<button class="btn btn-primario" data-action="otra-ronda">Otra ronda</button>' +
          '<button class="btn-texto" data-action="inicio">Volver al inicio</button>' +
        '</div>' +
      '</section>';
  }

  /* ---------- compartir ---------- */

  function emojiCuadro(d) {
    return d.correcto ? '🟩' : '🟥';
  }

  function textoDiario(r) {
    const fila = r.detalle.filter(function (d) { return d.abierta; }).map(emojiCuadro).join('');
    return '¿Será un bot? #' + pad3(r.numero || r.casoId) + '\n' +
      fila + ' ' + r.aciertosSenales + '/3 señales\n' +
      ETIQUETA[r.veredictoElegido] + ' ' + (r.veredictoAcierto ? '✅' : '❌');
  }

  function textoCaso(r) {
    const fila = r.detalle.filter(function (d) { return d.abierta; }).map(emojiCuadro).join('');
    return '¿Será un bot? Ronda\n' +
      fila + ' ' + (r.veredictoAcierto ? '🟩' : '🟥') + ' ' + ETIQUETA[r.veredictoElegido];
  }

  function textoRonda() {
    const filas = estado.ronda.resultados.map(function (r) {
      const fila = r.detalle.filter(function (d) { return d.abierta; }).map(emojiCuadro).join('');
      return fila + ' ' + (r.veredictoAcierto ? '🟩' : '🟥');
    }).join('\n');
    const veredictos = estado.ronda.resultados.filter(function (r) { return r.veredictoAcierto; }).length;
    return '¿Será un bot? Ronda\n' + filas + '\n' + veredictos + '/5 veredictos';
  }

  function textoActual() {
    if (estado.vista === 'resumen') return textoRonda();
    if (estado.resultado) {
      return estado.modo === 'diario' ? textoDiario(estado.resultado) : textoCaso(estado.resultado);
    }
    return '';
  }

  function urlPublica() {
    if (!/^https?:/.test(location.protocol)) return '';
    return location.href.split('#')[0];
  }

  async function compartirActual() {
    const texto = textoActual();
    if (!texto) return;
    const url = urlPublica();

    if (navigator.share) {
      try {
        await navigator.share({ title: '¿Será un bot?', text: texto, url: url || undefined });
        return;
      } catch (e) {
        if (e && e.name === 'AbortError') return;
      }
    }

    copiarTexto(url ? texto + '\n' + url : texto);
  }

  function copiarActual() {
    const texto = textoActual();
    if (!texto) return;
    const url = urlPublica();
    copiarTexto(url ? texto + '\n' + url : texto);
  }

  /* ---------- estado y navegación ---------- */

  function construirResultado() {
    const detalle = estado.caso.tabs.map(function (t) {
      const j = estado.juicios[t.familia];
      return {
        familia: t.familia,
        titulo: t.titulo,
        senal: t.senal,
        fuerza: t.fuerza || null,
        explica: t.explica,
        noPrueba: t.noPrueba,
        abierta: !!j,
        eleccion: j ? j.eleccion : null,
        correcto: j ? j.correcto : null
      };
    });

    const aciertos = detalle.filter(function (d) { return d.abierta && d.correcto; }).length;

    return {
      casoId: estado.caso.id,
      titulo: estado.caso.titulo,
      cierre: estado.caso.cierre,
      numero: estado.numeroDiario || estado.caso.id,
      detalle: detalle,
      aciertosSenales: aciertos,
      veredictoElegido: estado.veredicto,
      veredictoCorrecto: estado.caso.veredicto,
      veredictoAcierto: estado.veredicto === estado.caso.veredicto
    };
  }

  function irInicio() {
    estado = { vista: 'inicio' };
    render();
    window.scrollTo(0, 0);
  }

  function jugarDiario() {
    const dia = casoDelDia();
    estado = {
      vista: 'juego',
      modo: 'diario',
      caso: dia.caso,
      numeroDiario: dia.numero,
      abiertas: [],
      juicios: {},
      veredicto: null,
      resultado: null,
      ronda: null
    };
    render();
    window.scrollTo(0, 0);
  }

  function jugarIlimitado() {
    const casos = barajar(CASOS).slice(0, 5);
    estado = {
      vista: 'juego',
      modo: 'ilimitado',
      caso: null,
      numeroDiario: null,
      abiertas: [],
      juicios: {},
      veredicto: null,
      resultado: null,
      ronda: { casos: casos, indice: 0, resultados: [] }
    };
    cargarCaso(casos[0]);
  }

  function verResultadoDiario() {
    const guardado = leerDiario();
    if (!guardado) {
      jugarDiario();
      return;
    }
    estado = {
      vista: 'resultado',
      modo: 'diario',
      caso: null,
      numeroDiario: guardado.numero,
      abiertas: [],
      juicios: {},
      veredicto: null,
      resultado: guardado,
      ronda: null
    };
    render();
    window.scrollTo(0, 0);
  }

  function reiniciarDiario() {
    try {
      localStorage.removeItem(claveHoy());
    } catch (e) {
      /* almacenamiento no disponible */
    }
    irInicio();
  }

  function cargarCaso(caso) {
    estado.caso = caso;
    estado.abiertas = [];
    estado.juicios = {};
    estado.veredicto = null;
    estado.resultado = null;
    estado.vista = 'juego';
    render();
    window.scrollTo(0, 0);
  }

  function abrir(familia) {
    if (!estado.caso) return;
    if (estado.abiertas.length >= 3) return;
    if (estado.abiertas.indexOf(familia) !== -1) return;
    estado.abiertas.push(familia);
    render();
  }

  function juzgar(familia, valor) {
    if (!estado.caso) return;
    if (estado.juicios[familia]) return;
    if (estado.abiertas.indexOf(familia) === -1) return;

    const tab = estado.caso.tabs.filter(function (t) { return t.familia === familia; })[0];
    if (!tab) return;

    estado.juicios[familia] = { eleccion: valor, correcto: valor === tab.senal };
    render();
  }

  function elegirVeredicto(valor) {
    if (!estado.caso) return;
    if (Object.keys(estado.juicios).length < 3) return;

    estado.veredicto = valor;
    const resultado = construirResultado();
    estado.resultado = resultado;

    if (estado.modo === 'diario') {
      guardarDiario(resultado);
    }
    if (estado.modo === 'ilimitado' && estado.ronda) {
      estado.ronda.resultados.push(resultado);
    }

    estado.vista = 'resultado';
    render();
    window.scrollTo(0, 0);
  }

  function siguienteCaso() {
    if (!estado.ronda) return;
    if (estado.ronda.indice < estado.ronda.casos.length - 1) {
      estado.ronda.indice += 1;
      cargarCaso(estado.ronda.casos[estado.ronda.indice]);
    } else {
      estado.vista = 'resumen';
      render();
      window.scrollTo(0, 0);
    }
  }

  /* ---------- render ---------- */

  function render() {
    if (!CASOS.length) {
      app.innerHTML = '<p class="error">No se pudieron cargar los casos.</p>';
      return;
    }

    if (estado.vista === 'juego') {
      app.innerHTML = vistaJuego();
    } else if (estado.vista === 'resultado') {
      app.innerHTML = vistaResultado();
    } else if (estado.vista === 'resumen') {
      app.innerHTML = vistaResumen();
    } else {
      app.innerHTML = vistaInicio();
    }
  }

  /* ---------- eventos ---------- */

  document.addEventListener('click', function (e) {
    const el = e.target.closest('[data-action]');
    if (!el) return;

    const action = el.getAttribute('data-action');
    const family = el.getAttribute('data-family');
    const value = el.getAttribute('data-value');

    switch (action) {
      case 'inicio':
        irInicio();
        break;
      case 'jugar-diario':
        jugarDiario();
        break;
      case 'jugar-ilimitado':
        jugarIlimitado();
        break;
      case 'ver-resultado':
        verResultadoDiario();
        break;
      case 'reiniciar-diario':
        reiniciarDiario();
        break;
      case 'abrir':
        abrir(family);
        break;
      case 'juzgar':
        juzgar(family, value === 'si');
        break;
      case 'veredicto':
        elegirVeredicto(value);
        break;
      case 'siguiente':
        siguienteCaso();
        break;
      case 'otra-ronda':
        jugarIlimitado();
        break;
      case 'compartir':
        compartirActual();
        break;
      case 'copiar':
        copiarActual();
        break;
    }
  });

  function irAHash() {
    if (!location.hash) return;
    let destino = null;
    try {
      destino = document.querySelector(location.hash);
    } catch (e) {
      return;
    }
    if (destino && destino.scrollIntoView) {
      destino.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  }

  render();
  setTimeout(irAHash, 60);
})();
