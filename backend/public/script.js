const NUM_PARAM_SALUD = 12;

// Muestra la seccion pulsada y oculta el resto
function mostrar(seccion){
    let secciones = document.querySelectorAll(".seccion");  
    secciones.forEach(function(s){
        s.classList.remove("activa");   
    });
    document.getElementById(seccion).classList.add("activa");   
}


 function set(id, valor, clase) {
        let el = document.getElementById(id);
        if (!el) return;
        el.textContent = valor;
        asignarColor(el, clase);
    }
    
function actualizarEstado() {


    let ritmoActual = Math.floor(Math.random() * 80) + 40;
    let oxigenoActual = Math.floor(Math.random() * 20) + 80;
    let temperaturaActual = (Math.random() * 6 + 34).toFixed(1);
    let suenoMinutos = Math.floor(Math.random() * 360) + 240;
    let hidratacionActual = Math.floor(Math.random() * 60) + 40;
    let pasosActual = Math.floor(Math.random() * 12000) + 2000;
    let inflamacion = Math.floor(Math.random() * 100);     // 0 = mejor
    let energia = Math.floor(Math.random() * 100);         // 100 = mejor
    let mental = Math.floor(Math.random() * 100);          // 100 = tranquilo
    let circulacion = Math.floor(Math.random() * 100);
    let sangre = Math.floor(Math.random() * 100);
    let defensas = Math.floor(Math.random() * 100);
    let nanobots = Math.floor(Math.random() * 100);



    // BÁSICOS
    set("ritmoCardiacoValor", ritmoActual + " bpm",
        getColorClass("ritmoCardiaco", ritmoActual));

    set("oxigenoValor", oxigenoActual + "%",
        getColorClass("oxigeno", oxigenoActual));

    set("temperaturaValor", temperaturaActual + "°C",
        getColorClass("temperatura", temperaturaActual));

    let horas = Math.floor(suenoMinutos / 60);
    let min = suenoMinutos % 60;
    set("suenoValor", `${horas}h ${min}m`,
        getColorClass("sueno", suenoMinutos));

    set("hidratacionValor", hidratacionActual + "%",
        getColorClass("hidratacion", hidratacionActual));

    set("pasosValor", pasosActual.toLocaleString(),
        getColorClass("pasos", pasosActual));

    // NANOBOTS (texto simple)

    set("inflamacionValor",
        inflamacion < 30 ? "Baja" : inflamacion < 70 ? "Moderada" : "Alta",
        inflamacion < 30 ? "ok" : inflamacion < 70 ? "alerta" : "critico"
    );

    set("energiaValor",
        energia > 70 ? "Alta" : energia > 40 ? "Media" : "Baja",
        energia > 70 ? "ok" : energia > 40 ? "alerta" : "critico"
    );

    set("mentalValor",
        mental > 70 ? "Tranquilo" : mental > 40 ? "Estable" : "Tenso",
        mental > 70 ? "ok" : mental > 40 ? "alerta" : "critico"
    );

    set("circulacionValor",
        circulacion > 70 ? "Buena" : circulacion > 40 ? "Regular" : "Débil",
        circulacion > 70 ? "ok" : circulacion > 40 ? "alerta" : "critico"
    );

    set("sangreValor",
        sangre > 70 ? "Óptima" : sangre > 40 ? "Aceptable" : "Alterada",
        sangre > 70 ? "ok" : sangre > 40 ? "alerta" : "critico"
    );

    set("defensasValor",
        defensas > 70 ? "Fuertes" : defensas > 40 ? "Medias" : "Bajas",
        defensas > 70 ? "ok" : defensas > 40 ? "alerta" : "critico"
    );

    set("nanoValor",
        nanobots > 70 ? "Funcionando correctamente" :
        nanobots > 40 ? "Rendimiento reducido" : "Requiere revisión",
        nanobots > 70 ? "ok" : nanobots > 40 ? "alerta" : "critico"
    );

    // ====== CÁLCULO SALUD GENERAL ======
    let salud = 0;

    function score(ok, alerta) {
        if (ok) return 2;
        if (alerta) return 1;
        return 0;
    }

    salud += score(ritmoActual >= 60 && ritmoActual <= 100,
                   ritmoActual >= 50 && ritmoActual <= 110);

    salud += score(oxigenoActual >= 95,
                   oxigenoActual >= 90);

    salud += score(temperaturaActual >= 36 && temperaturaActual <= 37,
                   temperaturaActual >= 35 && temperaturaActual <= 38);

    salud += score(suenoMinutos >= 420,
                   suenoMinutos >= 300);

    salud += score(hidratacionActual >= 70,
                   hidratacionActual >= 50);

    salud += score(pasosActual >= 8000,
                   pasosActual >= 4000);

    // nanobots (invertidos o directos)
    salud += score(inflamacion < 30, inflamacion < 70);
    salud += score(energia > 70, energia > 40);
    salud += score(mental > 70, mental > 40);
    salud += score(circulacion > 70, circulacion > 40);
    salud += score(sangre > 70, sangre > 40);
    salud += score(defensas > 70, defensas > 40);
    salud += score(nanobots > 70, nanobots > 40);

    salud = salud / NUM_PARAM_SALUD;

    // ====== RESULTADO FINAL ======
    let saludElem = document.getElementById("saludTotal");
    asignarColor(saludElem, getColorClass("salud", salud));

    if (salud >= 1.5) {
        saludElem.textContent = "Salud General: Excelente";
    } else if (salud >= 0.8) {
        saludElem.textContent = "Salud General: Estable";
    } else {
        saludElem.textContent = "Salud General: Atención requerida";
    }
    actualizarHistorialDinamico();
}
// Función auxiliar para aplicar colores sin borrar otras clases 
function asignarColor(elemento, nuevaClase) {
    elemento.classList.remove("ok", "alerta", "critico");
    elemento.classList.add(nuevaClase);
}
function getColorClass(tipo, valor) {
    switch(tipo){

        case "ritmoCardiaco":
            if(valor < 50 || valor > 110) return "critico";
            else if(valor < 60 || valor > 100) return "alerta";
            else return "ok";

        case "oxigeno":
            if(valor < 90) return "critico";
            else if(valor < 95) return "alerta";
            else return "ok";

        case "temperatura":
            if(valor < 35 || valor > 38) return "critico";
            else if(valor < 36 || valor > 37) return "alerta";
            else return "ok";

        case "sueno":
            if(valor < 300) return "critico"; 
            else if(valor < 420) return "alerta"; 
            else return "ok";

        case "hidratacion":
            if(valor < 50) return "critico";
            else if(valor < 70) return "alerta";
            else return "ok";

        case "pasos":
            if(valor < 4000) return "critico";
            else if(valor < 8000) return "alerta";
            else return "ok";

        case "estres":
            if(valor > 70) return "critico";
            else if(valor > 40) return "alerta";
            else return "ok";

        case "salud":
            if(valor < 0.8) return "critico";
            else if(valor < 1.5) return "alerta";
            else return "ok";

        // =========================
        // 🧬 NUEVOS PARÁMETROS
        // =========================

        case "inflamacion":
            // aquí: cuanto MÁS alto, peor
            if(valor > 70) return "critico";
            else if(valor > 40) return "alerta";
            else return "ok";

        case "energia":
            // cuanto MÁS alto, mejor
            if(valor < 30) return "critico";
            else if(valor < 60) return "alerta";
            else return "ok";

        case "mental":
            if(valor < 30) return "critico";
            else if(valor < 60) return "alerta";
            else return "ok";

        case "circulacion":
            if(valor < 30) return "critico";
            else if(valor < 60) return "alerta";
            else return "ok";

        case "sangre":
            if(valor < 30) return "critico";
            else if(valor < 60) return "alerta";
            else return "ok";

        case "defensas":
            if(valor < 30) return "critico";
            else if(valor < 60) return "alerta";
            else return "ok";

        case "nanobots":
            if(valor < 30) return "critico";
            else if(valor < 60) return "alerta";
            else return "ok";
    }

    return "ok";
}


    function mostrar(id) {
    // Tu lógica actual para ocultar/mostrar secciones
    const secciones = document.querySelectorAll('.seccion');
    secciones.forEach(s => s.classList.remove('activa'));
    
    document.getElementById(id).classList.add('activa');

    // Animación extra para el historial
    if(id === 'historial') {
        const barras = document.querySelectorAll('.barra');
        barras.forEach(b => {
            const h = b.style.height;
            b.style.height = "0";
            setTimeout(() => b.style.height = h, 100);
        });
    }
}

// Función para generar la línea de tiempo basada en el estado actual 
function actualizarHistorialDinamico() {

    const lineaTiempo = document.querySelector('.linea-tiempo');
    if (!lineaTiempo) return;

    lineaTiempo.innerHTML = ''; // Limpiamos el historial estático
    let eventosGenerados = [];

    // Obtenemos los valores y colores actuales de las tarjetas
    const ritmoCardioClase = document.getElementById('ritmoCardiacoValor').className;
    const ritmoCardioValor = document.getElementById('ritmoCardiacoValor').textContent;
    
    const hidratacionClase = document.getElementById('hidratacionValor').className;
    
    const inflamacionClase = document.getElementById('inflamacionValor').className;
    const nanobotsClase = document.getElementById('nanoValor').className;
    const estadoMentalClase = document.getElementById('mentalValor').className;

    //  EVALUAR SISTEMA DE MONITORIZACIÓN 

    if (nanobotsClase.includes('critico') || nanobotsClase.includes('alerta')) {
        eventosGenerados.push(`
            <div class="evento critico">
                <div class="evento-punto"></div>
                <div class="evento-hora">Hace 2 min</div>
                <div class="evento-detalle">
                    <h4>Aviso del sistema de sensores</h4>
                    <p>Hemos detectado una señal débil en algunos sensores de monitorización. El sistema se está reiniciando automáticamente para asegurar que sus lecturas sigan siendo precisas.</p>
                </div>
            </div>
        `);
    } else {
        eventosGenerados.push(`
            <div class="evento azul">
                <div class="evento-punto"></div>
                <div class="evento-hora">Hace 5 min</div>
                <div class="evento-detalle">
                    <h4>Monitorización activa</h4>
                    <p>La red de biosensores funciona correctamente. Sus constantes vitales están siendo registradas de forma continua y segura.</p>
                </div>
            </div>
        `);
    }

    // EVALUAR CORAZÓN

    if (ritmoCardioClase.includes('critico')) {
        eventosGenerados.push(`
            <div class="evento critico">
                <div class="evento-punto"></div>
                <div class="evento-hora">Hace 15 min</div>
                <div class="evento-detalle">
                    <h4>Alerta de frecuencia cardíaca</h4>
                    <p>Nuestros sensores indican que su pulso está en ${ritmoCardioValor}, lo cual es inusual. Le recomendamos sentarse, descansar y, si siente algún malestar, avisar a un familiar o médico.</p>
                </div>
            </div>
        `);
    } else if (ritmoCardioClase.includes('alerta')) {
        eventosGenerados.push(`
            <div class="evento alerta">
                <div class="evento-punto"></div>
                <div class="evento-hora">Hace 20 min</div>
                <div class="evento-detalle">
                    <h4>Variación cardíaca leve</h4>
                    <p>Hemos registrado un ligero aumento en su ritmo cardíaco. Le sugerimos hacer una breve pausa en su actividad física actual.</p>
                </div>
            </div>
        `);
    }

    // EVALUAR INFLAMACIÓN / DOLOR 

    if (inflamacionClase.includes('critico') || inflamacionClase.includes('alerta')) {
        eventosGenerados.push(`
            <div class="evento alerta">
                <div class="evento-punto"></div>
                <div class="evento-hora">Hace 1 hora</div>
                <div class="evento-detalle">
                    <h4>Registro de inflamación</h4>
                    <p>Los sensores han detectado niveles elevados de inflamación muscular o articular. Sería conveniente no realizar esfuerzos físicos intensos hoy.</p>
                </div>
            </div>
        `);
    } else {
        eventosGenerados.push(`
            <div class="evento ok">
                <div class="evento-punto"></div>
                <div class="evento-hora">Hace 1.5 horas</div>
                <div class="evento-detalle">
                    <h4>Niveles articulares estables</h4>
                    <p>Las lecturas corporales no muestran signos de inflamación aguda. Su estado muscular y articular se mantiene dentro de los parámetros normales.</p>
                </div>
            </div>
        `);
    }

    //  EVALUAR HIDRATACIÓN O ESTADO MENTAL 
    if (hidratacionClase.includes('critico') || hidratacionClase.includes('alerta')) {
        eventosGenerados.push(`
            <div class="evento alerta">
                <div class="evento-punto"></div>
                <div class="evento-hora">Hace 3 horas</div>
                <div class="evento-detalle">
                    <h4>Aviso de hidratación</h4>
                    <p>Los niveles de líquidos en su cuerpo son inferiores a lo recomendado. Por favor, trate de beber un vaso de agua pronto para mantenerse hidratado.</p>
                </div>
            </div>
        `);
    } else if (estadoMentalClase.includes('critico') || estadoMentalClase.includes('alerta')) {
         eventosGenerados.push(`
            <div class="evento alerta">
                <div class="evento-punto"></div>
                <div class="evento-hora">Hace 4 horas</div>
                <div class="evento-detalle">
                    <h4>Registro de tensión o fatiga</h4>
                    <p>El sistema detecta marcadores asociados al cansancio o la tensión. Le aconsejamos tomarse un momento para sentarse y respirar profundamente.</p>
                </div>
            </div>
        `);
    } else {
         eventosGenerados.push(`
            <div class="evento ok">
                <div class="evento-punto"></div>
                <div class="evento-hora">Hace 4 horas</div>
                <div class="evento-detalle">
                    <h4>Parámetros de bienestar óptimos</h4>
                    <p>Sus niveles de hidratación y descanso se encuentran estables. Los registros indican un buen estado de bienestar general.</p>
                </div>
            </div>
        `);
    }

    eventosGenerados.push(`
        <div class="evento azul semana-pasada">
            <div class="evento-punto"></div>
            <div class="evento-hora">Ayer, 22:00</div>
            <div class="evento-detalle">
                <h4>Chequeo nocturno completado</h4>
                <p>El sistema registró un inicio de ciclo de sueño profundo adecuado y sin interrupciones.</p>
            </div>
        </div>
    `);

    eventosGenerados.push(`
        <div class="evento alerta semana-pasada">
            <div class="evento-punto"></div>
            <div class="evento-hora">Lunes, 17:30</div>
            <div class="evento-detalle">
                <h4>Aviso de fatiga detectado</h4>
                <p>Se registraron niveles de fatiga muscular tras su paseo vespertino. Los niveles se normalizaron tras el descanso.</p>
            </div>
        </div>
    `);

    eventosGenerados.push(`
        <div class="evento critico semana-pasada">
            <div class="evento-punto"></div>
            <div class="evento-hora">Sábado, 11:15</div>
            <div class="evento-detalle">
                <h4>Alerta de presión arterial</h4>
                <p>Registro inusual de tensión arterial. El sistema emitió un aviso en pantalla recomendando reposo inmediato y la medición con tensiómetro.</p>
            </div>
        </div>
    `);

    eventosGenerados.push(`
        <div class="evento ok semana-pasada">
            <div class="evento-punto"></div>
            <div class="evento-hora">Viernes, 09:00</div>
            <div class="evento-detalle">
                <h4>Reporte semanal óptimo</h4>
                <p>Todos los biosensores finalizaron la calibración semanal con éxito. Estado de salud general estable.</p>
            </div>
        </div>
    `);

   // Insertamos todo el historial en el HTML
    lineaTiempo.innerHTML = eventosGenerados.join('');
    
    //  TARJETA AMARILLA (Avisos Reales) 
    // Cuántas alertas o críticos han saltado HOY
    const eventosHoy = document.querySelectorAll('.linea-tiempo .evento:not(.semana-pasada)');
    let contadorAlertas = 0;
    
    eventosHoy.forEach(ev => {
        if(ev.classList.contains('alerta') || ev.classList.contains('critico')) {
            contadorAlertas++;
        }
    });
    
    const tarjetaAvisos = document.getElementById('resumenAvisos');
    if (tarjetaAvisos) {
        tarjetaAvisos.textContent = contadorAlertas;
    }

    // --- 2. TARJETA VERDE (Lecturas de Hoy) ---
    // Generamos un número alto que varíe ligeramente para simular actividad constante (ej. entre 130 y 150)
    const tarjetaLecturas = document.getElementById('resumenLecturas');
    if (tarjetaLecturas) {
        const lecturasAleatorias = Math.floor(Math.random() * 21) + 130;
        tarjetaLecturas.textContent = lecturasAleatorias;
    }

    // --- 3. TARJETA AZUL (Señal de Sensores) ---
    // Generamos un porcentaje muy alto y realista que fluctúe un poquito (ej. entre 98.5% y 100%)
    const tarjetaEficiencia = document.getElementById('resumenEficiencia');
    if (tarjetaEficiencia) {
        const porcentajeDinamico = (98.5 + (Math.random() * 1.5)).toFixed(1);
        tarjetaEficiencia.textContent = porcentajeDinamico + '%';
    }
    
    // Y finalmente, aplicamos el filtro
    aplicarFiltroActivo(); 
}

// Función para hacer funcionar los botones al hacer clic
function inicializarFiltros() {
    const botonesFiltro = document.querySelectorAll('.filtro');
    
    botonesFiltro.forEach(boton => {
        boton.addEventListener('click', function() {
            // Quitamos la clase 'activo' de todos los botones
            botonesFiltro.forEach(b => b.classList.remove('activo'));
            
            // Se la ponemos solo al botón que acabamos de hacer clic
            this.classList.add('activo');
            
            // Llamamos a la función que oculta o muestra las tarjetas
            aplicarFiltroActivo();
        });
    });
}

// Función que lee qué botón está activo y oculta/muestra los eventos
// Función que lee qué botón está activo y oculta/muestra los eventos
// Función que lee qué botón está activo, filtra los eventos y actualiza los números
// Función que lee qué botón está activo, filtra los eventos y actualiza los números con lógica senior y de monitorización pasiva
function aplicarFiltroActivo() {
    const botonActivo = document.querySelector('.filtro.activo');
    if (!botonActivo) return;

    const textoFiltro = botonActivo.textContent.trim().toLowerCase();
    const todosLosEventos = document.querySelectorAll('.linea-tiempo .evento');

    const containerTarjetas = document.querySelector('.historial-resumen');
    const tarjetaIzquierda = document.getElementById('resumenLecturas').parentElement;
    const tarjetaCentral = document.getElementById('resumenAvisos');
    const tarjetaDerecha = document.getElementById('resumenEficiencia').parentElement;

    let contadorCritico = 0;
    let contadorNormal = 0;

    // 1. Filtrar eventos y contar alertas
    todosLosEventos.forEach(evento => {
        const esSemanaPasada = evento.classList.contains('semana-pasada');
        const esCritico = evento.classList.contains('critico');
        const esAlerta = evento.classList.contains('alerta');

        if (textoFiltro.includes('crítica') || textoFiltro.includes('critica')) {
            if (esCritico) {
                evento.style.display = 'flex';
                contadorCritico++;
            } else {
                evento.style.display = 'none';
            }
        } else if (textoFiltro.includes('semana')) {
            evento.style.display = 'flex';
            if (esAlerta || esCritico) contadorNormal++;
        } else {
            if (esSemanaPasada) {
                evento.style.display = 'none';
            } else {
                evento.style.display = 'flex';
                if (esAlerta || esCritico) contadorNormal++;
            }
        }
    });

    // 2. Configuración visual de las tarjetas
    if (textoFiltro.includes('crítica') || textoFiltro.includes('critica')) {
        // OCULTAR LATERALES
        tarjetaIzquierda.classList.add('tarjeta-invisible');
        tarjetaDerecha.classList.add('tarjeta-invisible');
        
        // CENTRAR LA ÚNICA TARJETA RESTANTE
        if(containerTarjetas) {
            containerTarjetas.classList.add('critico-mode');
            containerTarjetas.style.justifyContent = 'center';
        }

        // SOLO EL NÚMERO DE ALERTAS CRÍTICAS
        tarjetaCentral.textContent = contadorCritico;
        tarjetaCentral.nextElementSibling.textContent = "ALERTAS CRÍTICAS TOTALES";
    } 
    else {
        // MOSTRAR TODO DE NUEVO (Hoy / Semana)
        tarjetaIzquierda.classList.remove('tarjeta-invisible');
        tarjetaDerecha.classList.remove('tarjeta-invisible');
        
        if(containerTarjetas) {
            containerTarjetas.classList.remove('critico-mode');
            containerTarjetas.style.justifyContent = 'space-between';
        }

        // Restaurar textos según el filtro
        if (textoFiltro.includes('semana')) {
            document.getElementById('resumenLecturas').textContent = "982";
            document.getElementById('resumenLecturas').nextElementSibling.textContent = "LECTURAS SEMANALES";
            tarjetaCentral.textContent = contadorNormal;
            tarjetaCentral.nextElementSibling.textContent = "AVISOS DE LA SEMANA";
            document.getElementById('resumenEficiencia').textContent = "99.8%";
        } else {
            document.getElementById('resumenLecturas').textContent = "134";
            document.getElementById('resumenLecturas').nextElementSibling.textContent = "LECTURAS DE HOY";
            tarjetaCentral.textContent = contadorNormal;
            tarjetaCentral.nextElementSibling.textContent = "AVISOS REGISTRADOS";
            document.getElementById('resumenEficiencia').textContent = "99.9%";
        }
    }
}
// Arrancamos todo cuando cargue la página
document.addEventListener('DOMContentLoaded', () => {
    inicializarFiltros();
    actualizarHistorialDinamico(); 
     actualizarMiPerfil();// ¡ESTA ES LA LÍNEA MÁGICA! 
});


async function actualizarMiPerfil() {
    try {
        const res = await fetch('/api/perfil');
        const datos = await res.json();
        
        console.log("Datos recibidos del servidor:", datos);

        if (res.ok && !datos.error) {
            // Usamos "datos" en todas las líneas:
            document.getElementById('perfil-nombre').innerText = datos.nombre;
            document.getElementById('perfil-username').innerText = `@${datos.username}`;
            document.getElementById('perfil-correo').innerText = datos.email;
            document.getElementById('perfil-id').innerText = datos.id;
            
            // Corregido: cambiamos "usuario" por "datos"
            document.getElementById('perfil-telefono').innerText = datos.telefono || "No indicado";
            document.getElementById('perfil-direccion').innerText = datos.direccion || "No indicada";
        } else {
            document.getElementById('perfil-nombre').innerText = "Usuario no identificado";
        }
    } catch (error) {
        console.error("Error al cargar perfil:", error);
    }
}