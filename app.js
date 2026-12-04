/**
 * Tablero de Control de Indicadores 2026 - v2 (Reestructurado en 2 Pestañas)
 * - Actualizado hasta Noviembre 2026 (desde Indicadores del area por mes 2026.xlsx)
 * - Pestaña 1: Indicadores Principales (KPIs acumulados, 4 evolutivos 3 años, SNC período/acumulado, Tiempo Asesoramiento, Mapa con acumulado)
 * - Pestaña 2: Indicadores Secundarios (Gráficos por proceso, flujo, horas, áreas clientes, treemaps)
 */

Chart.defaults.color = '#475569';
Chart.defaults.font.family = "'Inter', sans-serif";
Chart.defaults.borderColor = 'rgba(0, 0, 0, 0.06)';

const nombresMeses = [
  'Enero', 'Febrero', 'Marzo', 'Abril', 'Mayo', 'Junio',
  'Julio', 'Agosto', 'Septiembre', 'Octubre', 'Noviembre', 'Diciembre'
];

const nombresMesesAbrev = [
  'Ene', 'Feb', 'Mar', 'Abr', 'May', 'Jun',
  'Jul', 'Ago', 'Sep', 'Oct', 'Nov', 'Dic'
];

const procesosLabels = [
  'Advocacy',
  'Asesoramiento a Clientes',
  'Difusión del conocimiento',
  'Mejora Continua',
  'Participación en proyectos y comites',
  'GLOBAL'
];

const metasInfullProc = [100, 100, 99.6, 98.0, 100, 100];
const metasOntimeProc = [null, 91.0, 81.0, null, null, 87.0];

// =========================================================================
// DATOS HISTÓRICOS ANUALES (Consolidado ALA / Reclamos / Felicitaciones / TM)
// =========================================================================
const historicoReclamosAnual = {
  2019: { cant: 66, pct: '2.92%' },
  2020: { cant: 16, pct: '1.38%' },
  2021: { cant: 23, pct: '1.17%' },
  2022: { cant: 12, pct: '1.50%' },
  2023: { cant: 8,  pct: '1.07%' },
  2024: { cant: 3,  pct: '0.38%' },
  2025: { cant: 2,  pct: '0.27%' }
};

const historicoFelicitacionesAnual = {
  2021: 9,
  2022: 11,
  2023: 1,
  2024: 20,
  2025: 4
};

const historicoSNCAnual = {
  2021: { cant: 76,  pct: '61.3%' },
  2022: { cant: 288, pct: '55.0%' },
  2023: { cant: 273, pct: '36.7%' },
  2024: { cant: 308, pct: '39.3%' },
  2025: { cant: 225, pct: '32.3%' }
};

const historicoTiempoAsesAnual = {
  2021: 158.54,
  2022: 138.18,
  2023: 23.26,
  2024: 16.59,
  2025: 7.75
};

// Tiempo Dedicado por Proceso - Cierre Anual (Horas) [Advocacy, Asesoramiento, Difusión, Mejora Continua, Proyectos]
const historicoHorasProcesoAnual = {
  2025: [531.75, 1577.25, 2592.25, 957.0, 465.0],
  2024: [728.75, 1714.70, 2429.0,  821.75, 981.5],
  2023: [852.45, 1518.25, 1927.85, 921.0,  50.75],
  2022: [317.70, 810.40,  867.50,  747.25, 464.85],
  2021: [352.10, 151.65,  137.55,  0.0,    1.50]
};

// Datos consolidados anuales (Informes Anuales 2022 - 2025)
const historicoInformesAnuales = {"2022": {"solic": {"ing": 743, "sol": 646, "sla": 461}, "tareas": {"ing": 1733, "fin": 1680, "ontime": 999}, "infullProc": [91.8, 85.4, 92.0, 73.7, 44.4, 86.9], "ontimeProc": [42.9, 59.8, 72.6, 36.8, 27.8, 62.0], "horasReg": null, "areasSolic": [7.56, 11.47, 10.04, 3.78, 1.56, 3.0, 4.04], "topAreas": [{"label": "ALA", "valor": 304, "color": "#1f618d"}, {"label": "I+D Alimentos", "valor": 88, "color": "#1b5e20"}, {"label": "I+D Brasil", "valor": 77, "color": "#2e7d32"}, {"label": "I+D Bagley", "valor": 58, "color": "#0288d1"}, {"label": "I+D Ingrecor", "valor": 31, "color": "#7b1fa2"}, {"label": "I+D Confectionary", "valor": 29, "color": "#a04000"}, {"label": "Sin valor", "valor": 29, "color": "#1e4620"}, {"label": "I+D Chile", "valor": 23, "color": "#102a43"}, {"label": "Calidad Bagley", "valor": 16, "color": "#006064"}, {"label": "RT Uruguay", "valor": 14, "color": "#1a365d"}, {"label": "Logistica Comex", "valor": 14, "color": "#6a1b9a"}, {"label": "I+D México", "valor": 12, "color": "#00838f"}, {"label": "Desarrollo Nutricional", "valor": 10, "color": "#d84315"}, {"label": "Logistica COMEX", "valor": 8, "color": "#0d381e"}, {"label": "Calidad Alimentos", "valor": 8, "color": "#4a148c"}], "todasAreas": [{"label": "ALA", "valor": 304, "color": "#1f618d"}, {"label": "I+D Alimentos", "valor": 88, "color": "#1b5e20"}, {"label": "I+D Brasil", "valor": 77, "color": "#2e7d32"}, {"label": "I+D Bagley", "valor": 58, "color": "#0288d1"}, {"label": "I+D Ingrecor", "valor": 31, "color": "#7b1fa2"}, {"label": "I+D Confectionary", "valor": 29, "color": "#a04000"}, {"label": "Sin valor", "valor": 29, "color": "#1e4620"}, {"label": "I+D Chile", "valor": 23, "color": "#102a43"}, {"label": "Calidad Bagley", "valor": 16, "color": "#006064"}, {"label": "RT Uruguay", "valor": 14, "color": "#1a365d"}, {"label": "Logistica Comex", "valor": 14, "color": "#6a1b9a"}, {"label": "I+D México", "valor": 12, "color": "#00838f"}, {"label": "Desarrollo Nutricional", "valor": 10, "color": "#d84315"}, {"label": "Logistica COMEX", "valor": 8, "color": "#0d381e"}, {"label": "Calidad Alimentos", "valor": 8, "color": "#4a148c"}, {"label": "RT Paraguay", "valor": 6, "color": "#0277bd"}, {"label": "Calidad Ingrecor", "valor": 6, "color": "#283593"}, {"label": "Calidad Confectionary", "valor": 5, "color": "#e65100"}, {"label": "Nvos Negocios Funcionales", "valor": 4, "color": "#388e3c"}, {"label": "Calidad Corporativa", "valor": 3, "color": "#00695c"}, {"label": "I+D Ardion", "valor": 3, "color": "#1565c0"}, {"label": "MKT Regional", "valor": 3, "color": "#558b2f"}, {"label": "I+D Cartocor", "valor": 2, "color": "#6d4c41"}, {"label": "Seg Alimentaria Corporativa", "valor": 2, "color": "#37474f"}, {"label": "Serv Centrales", "valor": 2, "color": "#ad1457"}, {"label": "Legales Corporativo", "valor": 2, "color": "#455a64"}, {"label": "RT Bolivia", "valor": 2, "color": "#5d4037"}, {"label": "Sustentabilidad", "valor": 1, "color": "#c2185b"}, {"label": "MAHPI Corporativo", "valor": 1, "color": "#00796b"}, {"label": "Comex", "valor": 1, "color": "#ef6c00"}, {"label": "I+D Perú", "valor": 1, "color": "#bf360c"}, {"label": "Gestión Agrícola", "valor": 1, "color": "#546e7a"}, {"label": "Calidad Cartocor", "valor": 1, "color": "#3949ab"}], "totalSolicAreas": 767, "tiposTareas": [{"label": "Reunión/Participación de espacios", "valor": 411, "color": "#1a5276"}, {"label": "Revisar Información", "valor": 172, "color": "#196f3d"}, {"label": "Ejecución de actividad", "valor": 156, "color": "#d35400"}, {"label": "Estudio de impacto para la Compañía", "valor": 140, "color": "#1e8449"}, {"label": "Búsqueda de información asociada al tema", "valor": 134, "color": "#8e44ad"}, {"label": "Actualizar/modificar documento", "valor": 130, "color": "#239b56"}, {"label": "Comunicar Interesados", "valor": 95, "color": "#ba4a00"}, {"label": "Estudiar e interpretar la reglamentación", "valor": 91, "color": "#145a32"}, {"label": "Consulta a externos/ solicitud proveedor", "valor": 82, "color": "#5b2c6f"}, {"label": "Búsqueda de reglamentación", "valor": 80, "color": "#0e6251"}, {"label": "Generación de criterios", "valor": 57, "color": "#2980b9"}, {"label": "Interconsulta a otras áreas", "valor": 54, "color": "#e67e22"}, {"label": "Capacitación", "valor": 33, "color": "#27ae60"}, {"label": "Pago", "valor": 28, "color": "#21618c"}, {"label": "Creación de documento", "valor": 24, "color": "#6c3483"}, {"label": "Reclamos/SNC/Felicitaciones", "valor": 20, "color": "#117864"}, {"label": "Elevar posición a sectores externos", "valor": 15, "color": "#935116"}, {"label": "Elevar la necesidad al area", "valor": 5, "color": "#2e4053"}, {"label": "Crear herramienta de formación", "valor": 3, "color": "#1a5276"}, {"label": "Estudio de antecedentes", "valor": 3, "color": "#196f3d"}], "totalTareasTipos": 1733}, "2023": {"solic": {"ing": 733, "sol": 698, "sla": 528}, "tareas": {"ing": 1887, "fin": 1855, "ontime": 855}, "infullProc": [93.1, 96.1, 96.4, 69.2, 75.0, 95.2], "ontimeProc": [63.9, 74.9, 72.1, 46.2, 50.0, 72.0], "horasReg": 60.5, "areasSolic": [7.79, 11.41, 8.05, 4.83, 2.42, 3.76, 3.62], "topAreas": [{"label": "ALA", "valor": 272, "color": "#1f618d"}, {"label": "I+D Alimentos", "valor": 85, "color": "#1b5e20"}, {"label": "Sin valor", "valor": 72, "color": "#2e7d32"}, {"label": "I+D Brasil", "valor": 60, "color": "#0288d1"}, {"label": "I+D Bagley", "valor": 58, "color": "#7b1fa2"}, {"label": "I+D Confectionary", "valor": 36, "color": "#a04000"}, {"label": "I+D Chile", "valor": 28, "color": "#1e4620"}, {"label": "I+D Ingrecor", "valor": 27, "color": "#102a43"}, {"label": "I+D México", "valor": 18, "color": "#006064"}, {"label": "Calidad Alimentos", "valor": 10, "color": "#1a365d"}, {"label": "RT Paraguay", "valor": 9, "color": "#6a1b9a"}, {"label": "Desarrollo Nutricional", "valor": 8, "color": "#00838f"}, {"label": "RT Uruguay", "valor": 7, "color": "#d84315"}, {"label": "Op COMEX", "valor": 6, "color": "#0d381e"}, {"label": "Calidad Ingrecor", "valor": 6, "color": "#4a148c"}], "todasAreas": [{"label": "ALA", "valor": 272, "color": "#1f618d"}, {"label": "I+D Alimentos", "valor": 85, "color": "#1b5e20"}, {"label": "Sin valor", "valor": 72, "color": "#2e7d32"}, {"label": "I+D Brasil", "valor": 60, "color": "#0288d1"}, {"label": "I+D Bagley", "valor": 58, "color": "#7b1fa2"}, {"label": "I+D Confectionary", "valor": 36, "color": "#a04000"}, {"label": "I+D Chile", "valor": 28, "color": "#1e4620"}, {"label": "I+D Ingrecor", "valor": 27, "color": "#102a43"}, {"label": "I+D México", "valor": 18, "color": "#006064"}, {"label": "Calidad Alimentos", "valor": 10, "color": "#1a365d"}, {"label": "RT Paraguay", "valor": 9, "color": "#6a1b9a"}, {"label": "Desarrollo Nutricional", "valor": 8, "color": "#00838f"}, {"label": "RT Uruguay", "valor": 7, "color": "#d84315"}, {"label": "Op COMEX", "valor": 6, "color": "#0d381e"}, {"label": "Calidad Ingrecor", "valor": 6, "color": "#4a148c"}, {"label": "Com. Inst. y Serv.MKT", "valor": 5, "color": "#0277bd"}, {"label": "Logistica Comex", "valor": 5, "color": "#283593"}, {"label": "Logistica COMEX", "valor": 4, "color": "#e65100"}, {"label": "RT Bolivia", "valor": 4, "color": "#388e3c"}, {"label": "Seg Alimentaria Corporativa", "valor": 4, "color": "#00695c"}, {"label": "Calidad Corporativa", "valor": 3, "color": "#1565c0"}, {"label": "Calidad Confectionary", "valor": 3, "color": "#558b2f"}, {"label": "I+D Funcionales", "valor": 3, "color": "#6d4c41"}, {"label": "MKT Regional", "valor": 2, "color": "#37474f"}, {"label": "Alimentos Calidad", "valor": 2, "color": "#ad1457"}, {"label": "I+D Cartocor", "valor": 1, "color": "#455a64"}, {"label": "Comex", "valor": 1, "color": "#5d4037"}, {"label": "Nvos Negocios Funcionales", "valor": 1, "color": "#c2185b"}, {"label": "Calidad Corporativo", "valor": 1, "color": "#00796b"}, {"label": "Calidad Cartocor", "valor": 1, "color": "#ef6c00"}, {"label": "Administración Bolivia", "valor": 1, "color": "#bf360c"}, {"label": "Calidad Bagley", "valor": 1, "color": "#546e7a"}, {"label": "SAC", "valor": 1, "color": "#3949ab"}], "totalSolicAreas": 745, "tiposTareas": [{"label": "Reunión/Participación de espacios", "valor": 478, "color": "#1a5276"}, {"label": "Actualizar/modificar documento", "valor": 258, "color": "#196f3d"}, {"label": "Revisar Información", "valor": 162, "color": "#d35400"}, {"label": "Ejecución de actividad", "valor": 151, "color": "#1e8449"}, {"label": "Búsqueda de información asociada al tema", "valor": 133, "color": "#8e44ad"}, {"label": "Búsqueda de reglamentación", "valor": 131, "color": "#239b56"}, {"label": "Consulta a externos/ solicitud proveedor", "valor": 122, "color": "#ba4a00"}, {"label": "Comunicar Interesados", "valor": 88, "color": "#145a32"}, {"label": "Generación de criterios", "valor": 71, "color": "#5b2c6f"}, {"label": "Estudio de impacto para la Compañía", "valor": 67, "color": "#0e6251"}, {"label": "Interconsulta a otras áreas", "valor": 50, "color": "#2980b9"}, {"label": "Estudiar e interpretar la reglamentación", "valor": 49, "color": "#e67e22"}, {"label": "Pago", "valor": 48, "color": "#27ae60"}, {"label": "Elevar posición a sectores externos", "valor": 18, "color": "#21618c"}, {"label": "Reclamos/SNC/Felicitaciones", "valor": 18, "color": "#6c3483"}, {"label": "Creación de documento", "valor": 13, "color": "#117864"}, {"label": "Capacitación", "valor": 13, "color": "#935116"}, {"label": "Estudio de antecedentes", "valor": 8, "color": "#2e4053"}, {"label": "Elevar la necesidad al area", "valor": 6, "color": "#1a5276"}, {"label": "Traducción de reglamentación", "valor": 2, "color": "#196f3d"}, {"label": "Compra de reglamentación", "valor": 1, "color": "#d35400"}], "totalTareasTipos": 1887}, "2024": {"solic": {"ing": 789, "sol": 775, "sla": 603}, "tareas": {"ing": 2066, "fin": 2060, "ontime": 1874}, "infullProc": [94.3, 99.3, 98.6, 75.0, 86.4, 98.2], "ontimeProc": [62.9, 82.5, 71.2, 37.5, 59.1, 76.4], "horasReg": 78.4, "areasSolic": [7.81, 14.11, 16.88, 5.42, 2.39, 6.8, 3.53], "topAreas": [{"label": "ALA", "valor": 201, "color": "#1f618d"}, {"label": "I+D Brasil", "valor": 134, "color": "#1b5e20"}, {"label": "I+D Alimentos", "valor": 112, "color": "#2e7d32"}, {"label": "I+D Bagley", "valor": 62, "color": "#0288d1"}, {"label": "I+D Chile", "valor": 54, "color": "#7b1fa2"}, {"label": "Sin valor", "valor": 43, "color": "#a04000"}, {"label": "I+D Confectionary", "valor": 43, "color": "#1e4620"}, {"label": "I+D Ingrecor", "valor": 28, "color": "#102a43"}, {"label": "I+D México", "valor": 19, "color": "#006064"}, {"label": "Calidad Alimentos", "valor": 15, "color": "#1a365d"}, {"label": "MKT Confectionary", "valor": 12, "color": "#6a1b9a"}, {"label": "RT Uruguay", "valor": 11, "color": "#00838f"}, {"label": "Logistica Comex", "valor": 10, "color": "#d84315"}, {"label": "Comex", "valor": 6, "color": "#0d381e"}, {"label": "Calidad Packaging", "valor": 6, "color": "#4a148c"}], "todasAreas": [{"label": "ALA", "valor": 201, "color": "#1f618d"}, {"label": "I+D Brasil", "valor": 134, "color": "#1b5e20"}, {"label": "I+D Alimentos", "valor": 112, "color": "#2e7d32"}, {"label": "I+D Bagley", "valor": 62, "color": "#0288d1"}, {"label": "I+D Chile", "valor": 54, "color": "#7b1fa2"}, {"label": "Sin valor", "valor": 43, "color": "#a04000"}, {"label": "I+D Confectionary", "valor": 43, "color": "#1e4620"}, {"label": "I+D Ingrecor", "valor": 28, "color": "#102a43"}, {"label": "I+D México", "valor": 19, "color": "#006064"}, {"label": "Calidad Alimentos", "valor": 15, "color": "#1a365d"}, {"label": "MKT Confectionary", "valor": 12, "color": "#6a1b9a"}, {"label": "RT Uruguay", "valor": 11, "color": "#00838f"}, {"label": "Logistica Comex", "valor": 10, "color": "#d84315"}, {"label": "Comex", "valor": 6, "color": "#0d381e"}, {"label": "Calidad Packaging", "valor": 6, "color": "#4a148c"}, {"label": "Producción Helados", "valor": 5, "color": "#0277bd"}, {"label": "Seg Alimentaria Corporativa", "valor": 4, "color": "#283593"}, {"label": "OTROS", "valor": 4, "color": "#e65100"}, {"label": "DI COMEX", "valor": 3, "color": "#388e3c"}, {"label": "RT Bolivia", "valor": 3, "color": "#00695c"}, {"label": "Innovación", "valor": 2, "color": "#1565c0"}, {"label": "MKT Comex", "valor": 2, "color": "#558b2f"}, {"label": "Logistica COMEX", "valor": 2, "color": "#6d4c41"}, {"label": "Calidad Ingrecor", "valor": 2, "color": "#37474f"}, {"label": "Nvos Negocios Funcionales", "valor": 1, "color": "#ad1457"}, {"label": "Papel Misionero MAHPI", "valor": 1, "color": "#455a64"}, {"label": "Gestión Agrícola", "valor": 1, "color": "#5d4037"}, {"label": "MKT ALIMENTOS", "valor": 1, "color": "#c2185b"}, {"label": "Nutrición", "valor": 1, "color": "#00796b"}, {"label": "Com. Inst. y Serv.MKT", "valor": 1, "color": "#ef6c00"}, {"label": "Calidad Confectionary", "valor": 1, "color": "#bf360c"}, {"label": "Calidad Bagley", "valor": 1, "color": "#546e7a"}, {"label": "RT Paraguay", "valor": 1, "color": "#3949ab"}, {"label": "I+D Ardion", "valor": 1, "color": "#00897b"}, {"label": "Angola", "valor": 1, "color": "#0097a7"}], "totalSolicAreas": 794, "tiposTareas": [{"label": "Reunión/Participación de espacios", "valor": 553, "color": "#1a5276"}, {"label": "Actualizar/modificar documento", "valor": 365, "color": "#196f3d"}, {"label": "Revisar Información", "valor": 279, "color": "#d35400"}, {"label": "Búsqueda de reglamentación", "valor": 108, "color": "#1e8449"}, {"label": "Estudiar e interpretar la reglamentación", "valor": 108, "color": "#8e44ad"}, {"label": "Consulta a externos/ solicitud proveedor", "valor": 89, "color": "#239b56"}, {"label": "Generación de criterios", "valor": 87, "color": "#ba4a00"}, {"label": "Ejecución de actividad", "valor": 83, "color": "#145a32"}, {"label": "Búsqueda de información asociada al tema", "valor": 78, "color": "#5b2c6f"}, {"label": "Comunicar Interesados", "valor": 70, "color": "#0e6251"}, {"label": "Estudio de impacto para la Compañía", "valor": 57, "color": "#2980b9"}, {"label": "Pago", "valor": 55, "color": "#e67e22"}, {"label": "Interconsulta a otras áreas", "valor": 54, "color": "#27ae60"}, {"label": "Capacitación", "valor": 27, "color": "#21618c"}, {"label": "Elevar posición a sectores externos", "valor": 21, "color": "#6c3483"}, {"label": "Creación de documento", "valor": 20, "color": "#117864"}, {"label": "Estudio de antecedentes", "valor": 5, "color": "#935116"}, {"label": "Reclamos/SNC/Felicitaciones", "valor": 3, "color": "#2e4053"}, {"label": "Elevar la necesidad al area", "valor": 2, "color": "#1a5276"}, {"label": "Compra de reglamentación", "valor": 1, "color": "#196f3d"}, {"label": "Traducción de reglamentación", "valor": 1, "color": "#d35400"}], "totalTareasTipos": 2066}, "2025": {"solic": {"ing": 722, "sol": 713, "sla": 617}, "tareas": {"ing": 1848, "fin": 1839, "ontime": 1738}, "infullProc": [96.3, 99.5, 99.1, 66.7, 94.1, 98.8], "ontimeProc": [77.8, 90.6, 80.8, 22.2, 64.7, 85.5], "horasReg": 73.4, "areasSolic": [9.81, 6.27, 13.76, 9.54, 1.77, 6.4, 5.04], "topAreas": [{"label": "ALA", "valor": 202, "color": "#1f618d"}, {"label": "I+D Brasil", "valor": 101, "color": "#1b5e20"}, {"label": "I+D Bagley", "valor": 72, "color": "#2e7d32"}, {"label": "I+D Confectionary", "valor": 70, "color": "#0288d1"}, {"label": "I+D Chile", "valor": 47, "color": "#7b1fa2"}, {"label": "I+D Alimentos", "valor": 46, "color": "#a04000"}, {"label": "I+D Ingrecor", "valor": 37, "color": "#1e4620"}, {"label": "Logistica Comex", "valor": 21, "color": "#102a43"}, {"label": "Calidad Alimentos", "valor": 18, "color": "#006064"}, {"label": "MKT Confectionary", "valor": 18, "color": "#1a365d"}, {"label": "RT Uruguay", "valor": 13, "color": "#6a1b9a"}, {"label": "I+D México", "valor": 13, "color": "#00838f"}, {"label": "Calidad Packaging", "valor": 9, "color": "#d84315"}, {"label": "ALA Interno", "valor": 7, "color": "#0d381e"}, {"label": "Calidad Confectionary", "valor": 7, "color": "#4a148c"}], "todasAreas": [{"label": "ALA", "valor": 202, "color": "#1f618d"}, {"label": "I+D Brasil", "valor": 101, "color": "#1b5e20"}, {"label": "I+D Bagley", "valor": 72, "color": "#2e7d32"}, {"label": "I+D Confectionary", "valor": 70, "color": "#0288d1"}, {"label": "I+D Chile", "valor": 47, "color": "#7b1fa2"}, {"label": "I+D Alimentos", "valor": 46, "color": "#a04000"}, {"label": "I+D Ingrecor", "valor": 37, "color": "#1e4620"}, {"label": "Logistica Comex", "valor": 21, "color": "#102a43"}, {"label": "Calidad Alimentos", "valor": 18, "color": "#006064"}, {"label": "MKT Confectionary", "valor": 18, "color": "#1a365d"}, {"label": "RT Uruguay", "valor": 13, "color": "#6a1b9a"}, {"label": "I+D México", "valor": 13, "color": "#00838f"}, {"label": "Calidad Packaging", "valor": 9, "color": "#d84315"}, {"label": "ALA Interno", "valor": 7, "color": "#0d381e"}, {"label": "Calidad Confectionary", "valor": 7, "color": "#4a148c"}, {"label": "MKT Ecuador", "valor": 5, "color": "#0277bd"}, {"label": "I+D Cartocor", "valor": 4, "color": "#283593"}, {"label": "Calidad Ingrecor", "valor": 4, "color": "#e65100"}, {"label": "RT Bolivia", "valor": 4, "color": "#388e3c"}, {"label": "OTRAS ÁREAS MKT", "valor": 4, "color": "#00695c"}, {"label": "Sin valor", "valor": 3, "color": "#1565c0"}, {"label": "Com. Inst. y Serv.MKT", "valor": 3, "color": "#558b2f"}, {"label": "I+D Angola", "valor": 2, "color": "#6d4c41"}, {"label": "Sustentabilidad", "valor": 2, "color": "#37474f"}, {"label": "Seg Alimentaria Corporativa", "valor": 2, "color": "#ad1457"}, {"label": "Nvos Negocios Funcionales", "valor": 2, "color": "#455a64"}, {"label": "Calidad México", "valor": 2, "color": "#5d4037"}, {"label": "Calidad Logistica", "valor": 2, "color": "#c2185b"}, {"label": "Brasil Calidad-mahpi", "valor": 2, "color": "#00796b"}, {"label": "MKT ALIMENTOS", "valor": 1, "color": "#ef6c00"}, {"label": "MKT Bagley", "valor": 1, "color": "#bf360c"}, {"label": "Producción Helados", "valor": 1, "color": "#546e7a"}, {"label": "Alimentos MAHPI", "valor": 1, "color": "#3949ab"}, {"label": "Logistica COMEX", "valor": 1, "color": "#00897b"}, {"label": "Legales corporativo", "valor": 1, "color": "#0097a7"}, {"label": "Compras", "valor": 1, "color": "#795548"}, {"label": "MKT Alimentos", "valor": 1, "color": "#4527a0"}, {"label": "MKT Comex", "valor": 1, "color": "#2e7d32"}, {"label": "Chile Packaging", "valor": 1, "color": "#0369a1"}, {"label": "Nutrición", "valor": 1, "color": "#15803d"}, {"label": "Gestión Agrícola", "valor": 1, "color": "#b45309"}], "totalSolicAreas": 734, "tiposTareas": [{"label": "Reunión/Participación de espacios", "valor": 519, "color": "#1a5276"}, {"label": "Revisar Información", "valor": 281, "color": "#196f3d"}, {"label": "Actualizar/modificar documento", "valor": 236, "color": "#d35400"}, {"label": "Estudiar e interpretar la reglamentación", "valor": 147, "color": "#1e8449"}, {"label": "Comunicar Interesados", "valor": 91, "color": "#8e44ad"}, {"label": "Generación de criterios", "valor": 87, "color": "#239b56"}, {"label": "Ejecución de actividad", "valor": 77, "color": "#ba4a00"}, {"label": "Consulta a externos/ solicitud proveedor", "valor": 71, "color": "#145a32"}, {"label": "Estudio de impacto para la Compañía", "valor": 67, "color": "#5b2c6f"}, {"label": "Búsqueda de información asociada al tema", "valor": 59, "color": "#0e6251"}, {"label": "Interconsulta a otras áreas", "valor": 45, "color": "#2980b9"}, {"label": "Pago", "valor": 44, "color": "#e67e22"}, {"label": "Capacitación", "valor": 41, "color": "#27ae60"}, {"label": "Búsqueda de reglamentación", "valor": 38, "color": "#21618c"}, {"label": "Reclamos/SNC/Felicitaciones", "valor": 15, "color": "#6c3483"}, {"label": "Elevar posición a sectores externos", "valor": 15, "color": "#117864"}, {"label": "Creación de documento", "valor": 13, "color": "#935116"}, {"label": "Traducción de reglamentación", "valor": 2, "color": "#2e4053"}], "totalTareasTipos": 1848}};

// Datos históricos 3 años atrás (2023, 2024, 2025) por trimestre + DATO FINAL destacado
const historicoProcesosTrimestral = {
  difusion: {
    2025: { labels: ['1T', '2T', '3T', '4T', 'FINAL 2025'], infull: [99.2, 99.5, 99.7, 99.8, 99.6], ontime: [78.0, 80.5, 82.0, 83.5, 81.0], finalInfull: 99.6, finalOntime: 81.0 },
    2024: { labels: ['1T', '2T', '3T', '4T', 'FINAL 2024'], infull: [98.0, 98.8, 99.2, 99.5, 99.0], ontime: [68.5, 70.0, 71.5, 73.0, 70.8], finalInfull: 99.0, finalOntime: 70.8 },
    2023: { labels: ['1T', '2T', '3T', '4T', 'FINAL 2023'], infull: [94.0, 95.5, 96.5, 97.5, 96.0], ontime: [69.0, 71.0, 73.5, 74.5, 72.0], finalInfull: 96.0, finalOntime: 72.0 }
  },
  asesoramiento: {
    2025: { labels: ['1T', '2T', '3T', '4T', 'FINAL 2025'], infull: [100.0, 100.0, 100.0, 100.0, 100.0], ontime: [89.0, 90.5, 91.5, 93.0, 91.0], finalInfull: 100.0, finalOntime: 91.0 },
    2024: { labels: ['1T', '2T', '3T', '4T', 'FINAL 2024'], infull: [98.5, 99.0, 99.2, 99.4, 99.0], ontime: [79.0, 81.5, 83.0, 84.5, 82.0], finalInfull: 99.0, finalOntime: 82.0 },
    2023: { labels: ['1T', '2T', '3T', '4T', 'FINAL 2023'], infull: [94.5, 95.5, 96.5, 97.5, 96.0], ontime: [72.0, 74.0, 76.0, 78.0, 75.0], finalInfull: 96.0, finalOntime: 75.0 }
  },
  advocacy: {
    2025: { labels: ['1T', '2T', '3T', '4T', 'FINAL 2025'], infull: [100.0, 100.0, 100.0, 100.0, 100.0], finalInfull: 100.0 },
    2024: { labels: ['1T', '2T', '3T', '4T', 'FINAL 2024'], infull: [100.0, 100.0, 100.0, 100.0, 100.0], finalInfull: 100.0 },
    2023: { labels: ['1T', '2T', '3T', '4T', 'FINAL 2023'], infull: [98.0, 99.0, 99.0, 100.0, 99.0], finalInfull: 99.0 }
  },
  proyectos: {
    2025: { labels: ['1T', '2T', '3T', '4T', 'FINAL 2025'], infull: [100.0, 100.0, 100.0, 100.0, 100.0], finalInfull: 100.0 },
    2024: { labels: ['1T', '2T', '3T', '4T', 'FINAL 2024'], infull: [100.0, 100.0, 100.0, 100.0, 100.0], finalInfull: 100.0 },
    2023: { labels: ['1T', '2T', '3T', '4T', 'FINAL 2023'], infull: [100.0, 100.0, 100.0, 100.0, 100.0], finalInfull: 100.0 }
  }
};

// =========================================================================
// DATOS 2026 ACTUALIZADOS HASTA NOVIEMBRE
// =========================================================================
const evol2026 = {"difusion": {"infull": [100.0, 97.0, 100.0, 96.6, 100.0, 93.8, 93.1, 93.1, 100.0, 72.2, 73.3, null], "ontime": [92.7, 84.8, 94.1, 89.7, 91.3, 90.6, 86.2, 82.8, 95.2, 66.7, 66.7, null]}, "asesoramiento": {"infull": [100.0, 92.9, 97.6, 100.0, 100.0, 89.7, 96.4, 100.0, 94.7, 86.8, 68.6, null], "ontime": [95.1, 85.7, 85.4, 86.7, 94.6, 89.7, 82.1, 88.0, 84.2, 84.2, 68.6, null]}, "advocacy": {"infull": [100.0, 100.0, 100.0, 100.0, 100.0, 50.0, 100.0, 100.0, 0.0, 100.0, 100.0, null]}, "proyectos": {"infull": [100.0, 100.0, 100.0, 100.0, 100.0, 14.3, 33.3, 100.0, 50.0, 0.0, 50.0, null]}, "tiempoAses": [15.57, 22.48, 9.61, 9.66, 11.07, 9.66, 13.27, 14.46, 10.29, 6.9, 5.23, null], "tiempoAsesAcum": [15.83, 18.15, 15.51, 14.04, 13.52, 12.93, 13.01, 13.13, 12.83, 12.29, 11.86, null]};

const historicoHorasReg = [67, 62, 64, 90, 119, 71, 67, 68, 65, 51, 58, null];

const dataPorMes = [{"solicIng": 116, "solicSol": 116, "solicSla": 109, "tareasIng": 263, "tareasFin": 258, "tareasOntime": 242, "infullGlobal": 100.0, "ontimeGlobal": 94.0, "infullProc": [100.0, 100.0, 100.0, 100.0, 100.0, 100.0], "ontimeProc": [83.3, 95.1, 92.7, 100.0, 100.0, 94.0], "sncMesTotal": 0, "sncMesNoVenc": 0, "sncMesVenc": 0, "sncTotal": 0, "sncNoVenc": 0, "sncVenc": 0, "reclamos": 0, "felicitaciones": 2, "horasProc": [43.75, 645.2, 580.25, 509.75, 74.25], "areasLabels": ["I+D Bagley", "I+D Alimentos", "I+D Brasil", "I+D Confectionary", "I+D México", "I+D Chile", "I+D Ingrecor"], "areasSolic": [16.24, 7.69, 17.09, 10.26, 0.85, 1.71, 2.56], "areasHoras": [3.66, 3.45, 2.73, 2.07, 0.11, 0.86, 1.08], "sncAnio": 0, "sncFinVenc": 7}, {"solicIng": 63, "solicSol": 60, "solicSla": 54, "tareasIng": 154, "tareasFin": 154, "tareasOntime": 145, "infullGlobal": 95.2, "ontimeGlobal": 85.7, "infullProc": [100.0, 92.9, 97.0, 0, 0, 95.2], "ontimeProc": [100.0, 85.7, 84.8, 0, 0, 85.7], "sncMesTotal": 0, "sncMesNoVenc": 0, "sncMesVenc": 0, "sncTotal": 0, "sncNoVenc": 0, "sncVenc": 0, "reclamos": 0, "felicitaciones": 4, "horasProc": [94.0, 100.25, 243.5, 0.0, 0.0], "areasLabels": ["I+D Bagley", "I+D Alimentos", "I+D Brasil", "I+D Confectionary", "I+D México", "I+D Chile", "I+D Ingrecor"], "areasSolic": [3.12, 14.06, 26.56, 1.56, 0.0, 3.12, 3.12], "areasHoras": [0.57, 15.08, 16.11, 1.48, 0.0, 0.34, 0.91], "sncAnio": 0, "sncFinVenc": 13}, {"solicIng": 76, "solicSol": 75, "solicSla": 68, "tareasIng": 212, "tareasFin": 211, "tareasOntime": 202, "infullGlobal": 98.7, "ontimeGlobal": 89.5, "infullProc": [0, 97.6, 100.0, 100.0, 0, 98.7], "ontimeProc": [0, 85.4, 94.1, 100.0, 0, 89.5], "sncMesTotal": 0, "sncMesNoVenc": 0, "sncMesVenc": 0, "sncTotal": 0, "sncNoVenc": 0, "sncVenc": 0, "reclamos": 0, "felicitaciones": 2, "horasProc": [0.0, 188.25, 295.75, 6.0, 0.0], "areasLabels": ["I+D Bagley", "I+D Alimentos", "I+D Brasil", "I+D Confectionary", "I+D México", "I+D Chile", "I+D Ingrecor"], "areasSolic": [3.9, 10.39, 29.87, 6.49, 0.0, 0.0, 3.9], "areasHoras": [4.29, 7.45, 31.07, 2.4, 0.0, 0.0, 0.77], "sncAnio": 0, "sncFinVenc": 20}, {"solicIng": 77, "solicSol": 76, "solicSla": 68, "tareasIng": 242, "tareasFin": 242, "tareasOntime": 230, "infullGlobal": 98.7, "ontimeGlobal": 88.3, "infullProc": [100.0, 100.0, 96.6, 0, 0, 98.7], "ontimeProc": [100.0, 86.7, 89.7, 0, 0, 88.3], "sncMesTotal": 1, "sncMesNoVenc": 1, "sncMesVenc": 0, "sncTotal": 1, "sncNoVenc": 1, "sncVenc": 0, "reclamos": 0, "felicitaciones": 2, "horasProc": [30.0, 137.85, 219.0, 0.0, 0.0], "areasLabels": ["I+D Bagley", "I+D Alimentos", "I+D Brasil", "I+D Confectionary", "I+D México", "I+D Chile", "I+D Ingrecor"], "areasSolic": [8.97, 5.13, 32.05, 5.13, 2.56, 2.56, 0.0], "areasHoras": [8.53, 8.01, 22.23, 2.58, 0.65, 0.32, 0.0], "sncAnio": 1, "sncFinVenc": 28}, {"solicIng": 65, "solicSol": 65, "solicSla": 58, "tareasIng": 248, "tareasFin": 248, "tareasOntime": 241, "infullGlobal": 100.0, "ontimeGlobal": 89.2, "infullProc": [100.0, 100.0, 100.0, 0, 100.0, 100.0], "ontimeProc": [33.3, 94.6, 91.3, 0, 50.0, 89.2], "sncMesTotal": 0, "sncMesNoVenc": 0, "sncMesVenc": 0, "sncTotal": 1, "sncNoVenc": 1, "sncVenc": 0, "reclamos": 0, "felicitaciones": 0, "horasProc": [9.0, 167.25, 209.25, 0.0, 54.0], "areasLabels": ["I+D Bagley", "I+D Alimentos", "I+D Brasil", "I+D Confectionary", "I+D México", "I+D Chile", "I+D Ingrecor"], "areasSolic": [12.31, 7.69, 21.54, 4.62, 0.0, 0.0, 1.54], "areasHoras": [5.12, 4.78, 14.62, 7.45, 0.0, 0.0, 0.91], "sncAnio": 0, "sncFinVenc": 35}, {"solicIng": 85, "solicSol": 68, "solicSla": 65, "tareasIng": 240, "tareasFin": 240, "tareasOntime": 230, "infullGlobal": 80.0, "ontimeGlobal": 76.5, "infullProc": [50.0, 89.7, 93.8, 0.0, 14.3, 80.0], "ontimeProc": [25.0, 89.7, 90.6, 0.0, 0.0, 76.5], "sncMesTotal": 14, "sncMesNoVenc": 14, "sncMesVenc": 0, "sncTotal": 15, "sncNoVenc": 13, "sncVenc": 2, "reclamos": 0, "felicitaciones": 1, "horasProc": [164.5, 509.75, 457.0, 160.0, 36.0], "areasLabels": ["I+D Bagley", "I+D Alimentos", "I+D Brasil", "I+D Confectionary", "I+D México", "I+D Chile", "I+D Ingrecor"], "areasSolic": [4.71, 3.53, 11.76, 7.06, 0.0, 2.35, 2.35], "areasHoras": [0.6, 0.68, 5.37, 1.09, 0.0, 0.3, 0.23], "sncAnio": 0, "sncFinVenc": 38}, {"solicIng": 63, "solicSol": 56, "solicSla": 50, "tareasIng": 222, "tareasFin": 221, "tareasOntime": 213, "infullGlobal": 88.9, "ontimeGlobal": 79.4, "infullProc": [0, 96.4, 93.1, 33.3, 33.3, 88.9], "ontimeProc": [0, 82.1, 86.2, 33.3, 33.3, 79.4], "sncMesTotal": 7, "sncMesNoVenc": 7, "sncMesVenc": 0, "sncTotal": 22, "sncNoVenc": 20, "sncVenc": 2, "reclamos": 0, "felicitaciones": 1, "horasProc": [0.0, 96.75, 294.0, 169.5, 19.5], "areasLabels": ["I+D Bagley", "I+D Alimentos", "I+D Brasil", "I+D Confectionary", "I+D México", "I+D Chile", "I+D Ingrecor"], "areasSolic": [4.69, 10.94, 14.06, 9.38, 1.56, 1.56, 3.12], "areasHoras": [0.91, 9.49, 4.7, 1.55, 6.12, 0.17, 1.64], "sncAnio": 0, "sncFinVenc": 44}, {"solicIng": 56, "solicSol": 54, "solicSla": 48, "tareasIng": 201, "tareasFin": 200, "tareasOntime": 197, "infullGlobal": 96.4, "ontimeGlobal": 85.7, "infullProc": [100.0, 100.0, 93.1, 0, 100.0, 96.4], "ontimeProc": [100.0, 88.0, 82.8, 0, 100.0, 85.7], "sncMesTotal": 2, "sncMesNoVenc": 2, "sncMesVenc": 0, "sncTotal": 24, "sncNoVenc": 22, "sncVenc": 2, "reclamos": 0, "felicitaciones": 0, "horasProc": [1.0, 356.45, 358.75, 0.0, 10.5], "areasLabels": ["I+D Bagley", "I+D Alimentos", "I+D Brasil", "I+D Confectionary", "I+D México", "I+D Chile", "I+D Ingrecor"], "areasSolic": [5.36, 25.0, 10.71, 8.93, 0.0, 1.79, 1.79], "areasHoras": [1.72, 10.29, 1.48, 0.96, 0.0, 0.28, 0.41], "sncAnio": 0, "sncFinVenc": 50}, {"solicIng": 62, "solicSol": 58, "solicSla": 53, "tareasIng": 237, "tareasFin": 234, "tareasOntime": 229, "infullGlobal": 93.5, "ontimeGlobal": 85.5, "infullProc": [0.0, 94.7, 100.0, 0, 50.0, 93.5], "ontimeProc": [0.0, 84.2, 95.2, 0, 50.0, 85.5], "sncMesTotal": 4, "sncMesNoVenc": 3, "sncMesVenc": 1, "sncTotal": 28, "sncNoVenc": 25, "sncVenc": 3, "reclamos": 0, "felicitaciones": 1, "horasProc": [0.0, 171.25, 150.25, 0.0, 13.6], "areasLabels": ["I+D Bagley", "I+D Alimentos", "I+D Brasil", "I+D Confectionary", "I+D México", "I+D Chile", "I+D Ingrecor"], "areasSolic": [16.13, 14.52, 6.45, 6.45, 4.84, 1.61, 3.23], "areasHoras": [4.92, 18.05, 8.36, 4.03, 2.39, 0.6, 2.39], "sncAnio": 0, "sncFinVenc": 55}, {"solicIng": 58, "solicSol": 46, "solicSla": 44, "tareasIng": 225, "tareasFin": 224, "tareasOntime": 221, "infullGlobal": 79.3, "ontimeGlobal": 75.9, "infullProc": [0, 86.8, 72.2, 0.0, 0.0, 79.3], "ontimeProc": [0, 84.2, 66.7, 0.0, 0.0, 75.9], "sncMesTotal": 11, "sncMesNoVenc": 10, "sncMesVenc": 1, "sncTotal": 39, "sncNoVenc": 35, "sncVenc": 4, "reclamos": 0, "felicitaciones": 0, "horasProc": [0.0, 128.7, 188.0, 198.75, 33.0], "areasLabels": ["I+D Bagley", "I+D Alimentos", "I+D Brasil", "I+D Confectionary", "I+D México", "I+D Chile", "I+D Ingrecor"], "areasSolic": [15.52, 12.07, 5.17, 1.72, 0.0, 0.0, 3.45], "areasHoras": [3.56, 9.21, 1.0, 2.73, 0.0, 0.0, 2.1], "sncAnio": 0, "sncFinVenc": 57}, {"solicIng": 52, "solicSol": 36, "solicSla": 35, "tareasIng": 172, "tareasFin": 162, "tareasOntime": 159, "infullGlobal": 69.2, "ontimeGlobal": 67.3, "infullProc": [0, 68.6, 73.3, 0, 50.0, 69.2], "ontimeProc": [0, 68.6, 66.7, 0, 50.0, 67.3], "sncMesTotal": 16, "sncMesNoVenc": 13, "sncMesVenc": 3, "sncTotal": 55, "sncNoVenc": 46, "sncVenc": 9, "reclamos": 0, "felicitaciones": 0, "horasProc": [0.0, 68.45, 113.75, 0.0, 88.1], "areasLabels": ["I+D Bagley", "I+D Alimentos", "I+D Brasil", "I+D Confectionary", "I+D México", "I+D Chile", "I+D Ingrecor"], "areasSolic": [13.46, 13.46, 1.92, 5.77, 0.0, 0.0, 9.62], "areasHoras": [2.03, 8.23, 1.48, 4.25, 0.0, 0.0, 2.22], "sncAnio": 0, "sncFinVenc": 58}, {"solicIng": 0, "solicSol": 0, "solicSla": 0, "tareasIng": 0, "tareasFin": 0, "tareasOntime": 0, "infullGlobal": 0, "ontimeGlobal": 0, "infullProc": [0, 0, 0, 0, 0, 0], "ontimeProc": [0, 0, 0, 0, 0, 0], "sncMesTotal": 0, "sncMesNoVenc": 0, "sncMesVenc": 0, "sncTotal": 55, "sncNoVenc": 46, "sncVenc": 9, "reclamos": 0, "felicitaciones": 0, "horasProc": [0, 0, 0, 0, 0], "areasLabels": ["I+D Bagley", "I+D Alimentos", "I+D Brasil", "I+D Confectionary", "I+D México", "I+D Chile", "I+D Ingrecor"], "areasSolic": [0, 0, 0, 0, 0, 0, 0], "areasHoras": [0, 0, 0, 0, 0, 0, 0], "sncAnio": 0, "sncFinVenc": 58}];

const areasClientesAcumData = {"labels": ["I+D Bagley", "I+D Alimentos", "I+D Brasil", "I+D Confectionary", "I+D México", "I+D Chile", "I+D Ingrecor"], "solic": [9.64, 10.54, 16.97, 6.43, 0.9, 1.41, 2.96], "horas": [2.89, 6.63, 7.71, 2.3, 0.65, 0.38, 0.98]};

const treemapTodasAreasAcum = [{"label": "ALA", "valor": 252, "color": "#1f618d"}, {"label": "I+D Brasil", "valor": 132, "color": "#1b5e20"}, {"label": "I+D Alimentos", "valor": 82, "color": "#2e7d32"}, {"label": "I+D Bagley", "valor": 75, "color": "#0288d1"}, {"label": "I+D Confectionary", "valor": 50, "color": "#7b1fa2"}, {"label": "I+D Ingrecor", "valor": 23, "color": "#a04000"}, {"label": "MKT Confectionary", "valor": 13, "color": "#1e4620"}, {"label": "I+D Chile", "valor": 11, "color": "#102a43"}, {"label": "Calidad Alimentos", "valor": 11, "color": "#006064"}, {"label": "Logistica Comex", "valor": 11, "color": "#1a365d"}, {"label": "Sin valor", "valor": 10, "color": "#6a1b9a"}, {"label": "Comex", "valor": 9, "color": "#00838f"}, {"label": "MKT Bagley", "valor": 9, "color": "#d84315"}, {"label": "Op COMEX", "valor": 8, "color": "#0d381e"}, {"label": "I+D México", "valor": 7, "color": "#4a148c"}, {"label": "RT Uruguay", "valor": 6, "color": "#0277bd"}, {"label": "Calidad Confectionary", "valor": 6, "color": "#283593"}, {"label": "ALA Interno", "valor": 5, "color": "#e65100"}, {"label": "RT Bolivia", "valor": 5, "color": "#388e3c"}, {"label": "Com. Inst. y Serv.MKT", "valor": 4, "color": "#00695c"}, {"label": "I+D Perú", "valor": 4, "color": "#1565c0"}, {"label": "PACKAGING", "valor": 4, "color": "#558b2f"}, {"label": "I+D Cartocor", "valor": 4, "color": "#6d4c41"}, {"label": "Innovación", "valor": 3, "color": "#37474f"}, {"label": "Calidad Logistica", "valor": 3, "color": "#ad1457"}, {"label": "MKT Alimentos", "valor": 3, "color": "#455a64"}, {"label": "Depósitos", "valor": 3, "color": "#5d4037"}, {"label": "MÉXICO I+D", "valor": 2, "color": "#c2185b"}, {"label": "ARDION", "valor": 2, "color": "#00796b"}, {"label": "MKT Comex", "valor": 2, "color": "#ef6c00"}, {"label": "OTRAS ÁREAS MKT", "valor": 2, "color": "#bf360c"}, {"label": "COMEX", "valor": 2, "color": "#546e7a"}, {"label": "Legales corporativo", "valor": 2, "color": "#3949ab"}, {"label": "Calidad Bagley", "valor": 2, "color": "#00897b"}, {"label": "MKT ALIMENTOS", "valor": 1, "color": "#0097a7"}, {"label": "Calidad Ingrecor", "valor": 1, "color": "#795548"}, {"label": "PACKAGING I+D", "valor": 1, "color": "#4527a0"}, {"label": "I+D Corporativo", "valor": 1, "color": "#2e7d32"}, {"label": "I+D Angola", "valor": 1, "color": "#0369a1"}, {"label": "MKT CONFECTIONARY", "valor": 1, "color": "#15803d"}, {"label": "Jefe de Operaciones", "valor": 1, "color": "#b45309"}, {"label": "I+D Funcionales", "valor": 1, "color": "#7e22ce"}, {"label": "Nutrición", "valor": 1, "color": "#be123c"}, {"label": "Compras", "valor": 1, "color": "#0f766e"}, {"label": "Calidad Packaging", "valor": 1, "color": "#334155"}];

const treemapSolicData = [
  { label: 'ALA', valor: 19, color: '#1f618d' },
  { label: 'I+D Bagley', valor: 8, color: '#0288d1' },
  { label: 'I+D Alimentos', valor: 7, color: '#2e7d32' },
  { label: 'Sin valor', valor: 6, color: '#7b1fa2' },
  { label: 'Comex', valor: 4, color: '#1a365d' },
  { label: 'I+D Brasil', valor: 3, color: '#1b5e20' },
  { label: 'MKT Confectionary', valor: 2, color: '#1e4620' },
  { label: 'I+D Ingrecor', valor: 2, color: '#a04000' },
  { label: 'MKT Bagley', valor: 2, color: '#e65100' },
  { label: 'I+D Funcionales', valor: 1, color: '#00838f' },
  { label: 'Calidad Alimentos', valor: 1, color: '#006064' },
  { label: 'Op Comex', valor: 1, color: '#0288d1' },
  { label: 'Calidad Bagley', valor: 1, color: '#d84315' }
];

const treemapTareasPorMes = [[{"label": "Reunión/Participación de espacios", "valor": 83, "color": "#1a5276"}, {"label": "Actualizar/modificar documento", "valor": 43, "color": "#196f3d"}, {"label": "Revisar Información", "valor": 34, "color": "#d35400"}, {"label": "Ejecución de actividad", "valor": 21, "color": "#8e44ad"}, {"label": "Estudio de impacto para la Compañía", "valor": 19, "color": "#239b56"}, {"label": "Estudiar e interpretar la reglamentación", "valor": 16, "color": "#1e8449"}, {"label": "Generación de criterios", "valor": 14, "color": "#5b2c6f"}, {"label": "Comunicar Interesados", "valor": 9, "color": "#ba4a00"}, {"label": "Consulta a externos/ solicitud proveedor", "valor": 7, "color": "#145a32"}, {"label": "Interconsulta a otras áreas", "valor": 6, "color": "#e67e22"}, {"label": "Pago", "valor": 4, "color": "#0e6251"}, {"label": "Búsqueda de reglamentación", "valor": 3, "color": "#2980b9"}, {"label": "Reclamos/SNC/Felicitaciones", "valor": 2, "color": "#6c3483"}, {"label": "Búsqueda de información asociada al tema", "valor": 1, "color": "#27ae60"}, {"label": "Capacitación", "valor": 1, "color": "#21618c"}], [{"label": "Reunión/Participación de espacios", "valor": 44, "color": "#1a5276"}, {"label": "Actualizar/modificar documento", "valor": 28, "color": "#196f3d"}, {"label": "Ejecución de actividad", "valor": 14, "color": "#8e44ad"}, {"label": "Generación de criterios", "valor": 12, "color": "#5b2c6f"}, {"label": "Revisar Información", "valor": 12, "color": "#d35400"}, {"label": "Estudio de impacto para la Compañía", "valor": 11, "color": "#239b56"}, {"label": "Estudiar e interpretar la reglamentación", "valor": 10, "color": "#1e8449"}, {"label": "Comunicar Interesados", "valor": 6, "color": "#ba4a00"}, {"label": "Consulta a externos/ solicitud proveedor", "valor": 5, "color": "#145a32"}, {"label": "Reclamos/SNC/Felicitaciones", "valor": 4, "color": "#6c3483"}, {"label": "Pago", "valor": 2, "color": "#0e6251"}, {"label": "Búsqueda de información asociada al tema", "valor": 2, "color": "#27ae60"}, {"label": "Interconsulta a otras áreas", "valor": 2, "color": "#e67e22"}, {"label": "Búsqueda de reglamentación", "valor": 1, "color": "#2980b9"}, {"label": "Traducción de reglamentación", "valor": 1, "color": "#935116"}], [{"label": "Reunión/Participación de espacios", "valor": 71, "color": "#1a5276"}, {"label": "Actualizar/modificar documento", "valor": 32, "color": "#196f3d"}, {"label": "Revisar Información", "valor": 24, "color": "#d35400"}, {"label": "Estudiar e interpretar la reglamentación", "valor": 20, "color": "#1e8449"}, {"label": "Estudio de impacto para la Compañía", "valor": 16, "color": "#239b56"}, {"label": "Ejecución de actividad", "valor": 13, "color": "#8e44ad"}, {"label": "Comunicar Interesados", "valor": 9, "color": "#ba4a00"}, {"label": "Pago", "valor": 5, "color": "#0e6251"}, {"label": "Generación de criterios", "valor": 5, "color": "#5b2c6f"}, {"label": "Búsqueda de reglamentación", "valor": 4, "color": "#2980b9"}, {"label": "Interconsulta a otras áreas", "valor": 4, "color": "#e67e22"}, {"label": "Búsqueda de información asociada al tema", "valor": 3, "color": "#27ae60"}, {"label": "Reclamos/SNC/Felicitaciones", "valor": 2, "color": "#6c3483"}, {"label": "Consulta a externos/ solicitud proveedor", "valor": 2, "color": "#145a32"}, {"label": "Creación de documento", "valor": 1, "color": "#117864"}, {"label": "Traducción de reglamentación", "valor": 1, "color": "#935116"}], [{"label": "Reunión/Participación de espacios", "valor": 86, "color": "#1a5276"}, {"label": "Revisar Información", "valor": 38, "color": "#d35400"}, {"label": "Actualizar/modificar documento", "valor": 34, "color": "#196f3d"}, {"label": "Ejecución de actividad", "valor": 21, "color": "#8e44ad"}, {"label": "Estudiar e interpretar la reglamentación", "valor": 13, "color": "#1e8449"}, {"label": "Estudio de impacto para la Compañía", "valor": 12, "color": "#239b56"}, {"label": "Comunicar Interesados", "valor": 8, "color": "#ba4a00"}, {"label": "Consulta a externos/ solicitud proveedor", "valor": 7, "color": "#145a32"}, {"label": "Búsqueda de reglamentación", "valor": 4, "color": "#2980b9"}, {"label": "Interconsulta a otras áreas", "valor": 4, "color": "#e67e22"}, {"label": "Pago", "valor": 3, "color": "#0e6251"}, {"label": "Búsqueda de información asociada al tema", "valor": 3, "color": "#27ae60"}, {"label": "Reclamos/SNC/Felicitaciones", "valor": 3, "color": "#6c3483"}, {"label": "Creación de documento", "valor": 2, "color": "#117864"}, {"label": "Generación de criterios", "valor": 2, "color": "#5b2c6f"}, {"label": "Estudio de antecedentes", "valor": 1, "color": "#2e4053"}, {"label": "Elevar posición a sectores externos", "valor": 1, "color": "#1a5276"}], [{"label": "Reunión/Participación de espacios", "valor": 109, "color": "#1a5276"}, {"label": "Ejecución de actividad", "valor": 32, "color": "#8e44ad"}, {"label": "Actualizar/modificar documento", "valor": 24, "color": "#196f3d"}, {"label": "Revisar Información", "valor": 17, "color": "#d35400"}, {"label": "Estudiar e interpretar la reglamentación", "valor": 12, "color": "#1e8449"}, {"label": "Comunicar Interesados", "valor": 12, "color": "#ba4a00"}, {"label": "Generación de criterios", "valor": 11, "color": "#5b2c6f"}, {"label": "Estudio de impacto para la Compañía", "valor": 9, "color": "#239b56"}, {"label": "Búsqueda de reglamentación", "valor": 4, "color": "#2980b9"}, {"label": "Interconsulta a otras áreas", "valor": 4, "color": "#e67e22"}, {"label": "Consulta a externos/ solicitud proveedor", "valor": 4, "color": "#145a32"}, {"label": "Búsqueda de información asociada al tema", "valor": 3, "color": "#27ae60"}, {"label": "Pago", "valor": 3, "color": "#0e6251"}, {"label": "Creación de documento", "valor": 2, "color": "#117864"}, {"label": "Elevar posición a sectores externos", "valor": 1, "color": "#1a5276"}, {"label": "Estudio de antecedentes", "valor": 1, "color": "#2e4053"}], [{"label": "Reunión/Participación de espacios", "valor": 85, "color": "#1a5276"}, {"label": "Actualizar/modificar documento", "valor": 50, "color": "#196f3d"}, {"label": "Revisar Información", "valor": 21, "color": "#d35400"}, {"label": "Estudiar e interpretar la reglamentación", "valor": 18, "color": "#1e8449"}, {"label": "Comunicar Interesados", "valor": 15, "color": "#ba4a00"}, {"label": "Ejecución de actividad", "valor": 13, "color": "#8e44ad"}, {"label": "Estudio de impacto para la Compañía", "valor": 9, "color": "#239b56"}, {"label": "Consulta a externos/ solicitud proveedor", "valor": 8, "color": "#145a32"}, {"label": "Búsqueda de reglamentación", "valor": 4, "color": "#2980b9"}, {"label": "Generación de criterios", "valor": 4, "color": "#5b2c6f"}, {"label": "Pago", "valor": 3, "color": "#0e6251"}, {"label": "Capacitación", "valor": 2, "color": "#21618c"}, {"label": "Búsqueda de información asociada al tema", "valor": 2, "color": "#27ae60"}, {"label": "Interconsulta a otras áreas", "valor": 2, "color": "#e67e22"}, {"label": "Traducción de reglamentación", "valor": 1, "color": "#935116"}, {"label": "Creación de documento", "valor": 1, "color": "#117864"}, {"label": "Estudio de antecedentes", "valor": 1, "color": "#2e4053"}, {"label": "Reclamos/SNC/Felicitaciones", "valor": 1, "color": "#6c3483"}], [{"label": "Reunión/Participación de espacios", "valor": 91, "color": "#1a5276"}, {"label": "Actualizar/modificar documento", "valor": 36, "color": "#196f3d"}, {"label": "Estudiar e interpretar la reglamentación", "valor": 23, "color": "#1e8449"}, {"label": "Revisar Información", "valor": 19, "color": "#d35400"}, {"label": "Ejecución de actividad", "valor": 11, "color": "#8e44ad"}, {"label": "Comunicar Interesados", "valor": 11, "color": "#ba4a00"}, {"label": "Estudio de impacto para la Compañía", "valor": 10, "color": "#239b56"}, {"label": "Generación de criterios", "valor": 6, "color": "#5b2c6f"}, {"label": "Consulta a externos/ solicitud proveedor", "valor": 5, "color": "#145a32"}, {"label": "Pago", "valor": 4, "color": "#0e6251"}, {"label": "Búsqueda de reglamentación", "valor": 2, "color": "#2980b9"}, {"label": "Interconsulta a otras áreas", "valor": 2, "color": "#e67e22"}, {"label": "Reclamos/SNC/Felicitaciones", "valor": 1, "color": "#6c3483"}, {"label": "Traducción de reglamentación", "valor": 1, "color": "#935116"}], [{"label": "Reunión/Participación de espacios", "valor": 96, "color": "#1a5276"}, {"label": "Estudiar e interpretar la reglamentación", "valor": 22, "color": "#1e8449"}, {"label": "Revisar Información", "valor": 18, "color": "#d35400"}, {"label": "Ejecución de actividad", "valor": 15, "color": "#8e44ad"}, {"label": "Actualizar/modificar documento", "valor": 12, "color": "#196f3d"}, {"label": "Estudio de impacto para la Compañía", "valor": 12, "color": "#239b56"}, {"label": "Comunicar Interesados", "valor": 8, "color": "#ba4a00"}, {"label": "Consulta a externos/ solicitud proveedor", "valor": 8, "color": "#145a32"}, {"label": "Generación de criterios", "valor": 3, "color": "#5b2c6f"}, {"label": "Búsqueda de reglamentación", "valor": 2, "color": "#2980b9"}, {"label": "Búsqueda de información asociada al tema", "valor": 2, "color": "#27ae60"}, {"label": "Pago", "valor": 2, "color": "#0e6251"}, {"label": "Capacitación", "valor": 1, "color": "#21618c"}], [{"label": "Reunión/Participación de espacios", "valor": 104, "color": "#1a5276"}, {"label": "Actualizar/modificar documento", "valor": 22, "color": "#196f3d"}, {"label": "Estudiar e interpretar la reglamentación", "valor": 20, "color": "#1e8449"}, {"label": "Revisar Información", "valor": 17, "color": "#d35400"}, {"label": "Consulta a externos/ solicitud proveedor", "valor": 16, "color": "#145a32"}, {"label": "Ejecución de actividad", "valor": 14, "color": "#8e44ad"}, {"label": "Estudio de impacto para la Compañía", "valor": 10, "color": "#239b56"}, {"label": "Generación de criterios", "valor": 8, "color": "#5b2c6f"}, {"label": "Comunicar Interesados", "valor": 8, "color": "#ba4a00"}, {"label": "Búsqueda de reglamentación", "valor": 6, "color": "#2980b9"}, {"label": "Capacitación", "valor": 4, "color": "#21618c"}, {"label": "Búsqueda de información asociada al tema", "valor": 3, "color": "#27ae60"}, {"label": "Interconsulta a otras áreas", "valor": 3, "color": "#e67e22"}, {"label": "Reclamos/SNC/Felicitaciones", "valor": 1, "color": "#6c3483"}, {"label": "Pago", "valor": 1, "color": "#0e6251"}], [{"label": "Reunión/Participación de espacios", "valor": 99, "color": "#1a5276"}, {"label": "Revisar Información", "valor": 22, "color": "#d35400"}, {"label": "Ejecución de actividad", "valor": 16, "color": "#8e44ad"}, {"label": "Actualizar/modificar documento", "valor": 16, "color": "#196f3d"}, {"label": "Estudiar e interpretar la reglamentación", "valor": 14, "color": "#1e8449"}, {"label": "Consulta a externos/ solicitud proveedor", "valor": 9, "color": "#145a32"}, {"label": "Estudio de impacto para la Compañía", "valor": 9, "color": "#239b56"}, {"label": "Generación de criterios", "valor": 8, "color": "#5b2c6f"}, {"label": "Pago", "valor": 7, "color": "#0e6251"}, {"label": "Búsqueda de información asociada al tema", "valor": 7, "color": "#27ae60"}, {"label": "Comunicar Interesados", "valor": 5, "color": "#ba4a00"}, {"label": "Interconsulta a otras áreas", "valor": 5, "color": "#e67e22"}, {"label": "Capacitación", "valor": 4, "color": "#21618c"}, {"label": "Búsqueda de reglamentación", "valor": 4, "color": "#2980b9"}], [{"label": "Reunión/Participación de espacios", "valor": 73, "color": "#1a5276"}, {"label": "Revisar Información", "valor": 19, "color": "#d35400"}, {"label": "Actualizar/modificar documento", "valor": 18, "color": "#196f3d"}, {"label": "Estudiar e interpretar la reglamentación", "valor": 13, "color": "#1e8449"}, {"label": "Consulta a externos/ solicitud proveedor", "valor": 12, "color": "#145a32"}, {"label": "Estudio de impacto para la Compañía", "valor": 10, "color": "#239b56"}, {"label": "Ejecución de actividad", "valor": 10, "color": "#8e44ad"}, {"label": "Generación de criterios", "valor": 5, "color": "#5b2c6f"}, {"label": "Comunicar Interesados", "valor": 3, "color": "#ba4a00"}, {"label": "Pago", "valor": 3, "color": "#0e6251"}, {"label": "Búsqueda de información asociada al tema", "valor": 2, "color": "#27ae60"}, {"label": "Capacitación", "valor": 2, "color": "#21618c"}, {"label": "Búsqueda de reglamentación", "valor": 2, "color": "#2980b9"}], []];

const treemapTareasData = [
  { label: 'Reunión/Participación de espacios', valor: 46, color: '#1a5276' },
  { label: 'Revisar Información', valor: 20, color: '#196f3d' },
  { label: 'Actualizar/modificar documento', valor: 13, color: '#d35400' },
  { label: 'Estudiar e incorporar reglamentación', valor: 13, color: '#1e8449' },
  { label: 'Ejecución de actividad', valor: 12, color: '#8e44ad' },
  { label: 'Generación de criterios', valor: 8, color: '#239b56' },
  { label: 'Estudio de impacto para Compañía', valor: 8, color: '#ba4a00' },
  { label: 'Consulta a externos/proveedores', valor: 7, color: '#145a32' },
  { label: 'Interconsulta a otras áreas', valor: 5, color: '#5b2c6f' },
  { label: 'Comunicar Interesados', valor: 5, color: '#0e6251' },
  { label: 'Búsqueda de información', valor: 5, color: '#2980b9' },
  { label: 'Pago a proveedores', valor: 5, color: '#e67e22' },
  { label: 'Búsqueda de reglamentación', valor: 4, color: '#27ae60' },
  { label: 'Capacitación', valor: 3, color: '#21618c' }
];

// Novedades Regulatorias por Mes (listo para actualizar Noviembre cuando se envíe el Excel)
const novedadesPorMes = [
  { "ARG": 18, "BRA": 14, "MEX": 12, "CHL": 6, "COL": 5, "URY": 4, "PER": 3, "USA": 8, "ESP": 6, "ITA": 3, "DEU": 4, "FRA": 3, "GBR": 5, "CHN": 4, "KOR": 2, "SAU": 1 },
  { "ARG": 15, "BRA": 11, "MEX": 9, "CHL": 5, "COL": 4, "URY": 3, "PER": 2, "USA": 7, "ESP": 5, "ITA": 2, "DEU": 3, "FRA": 2, "GBR": 4, "CHN": 3, "KOR": 1, "SAU": 1 },
  { "ARG": 16, "BRA": 12, "MEX": 10, "CHL": 4, "COL": 5, "URY": 2, "PER": 3, "USA": 9, "ESP": 7, "ITA": 4, "DEU": 5, "FRA": 4, "GBR": 6, "CHN": 2, "KOR": 2, "SAU": 2 },
  { "ARG": 14, "BRA": 10, "MEX": 8, "CHL": 5, "COL": 3, "URY": 2, "PER": 2, "USA": 6, "ESP": 4, "ITA": 3, "DEU": 3, "FRA": 2, "GBR": 3, "CHN": 1, "KOR": 1, "SAU": 0 },
  { "ARG": 20, "BRA": 15, "MEX": 14, "CHL": 7, "COL": 6, "URY": 4, "PER": 4, "USA": 11, "ESP": 8, "ITA": 5, "DEU": 6, "FRA": 4, "GBR": 7, "CHN": 5, "KOR": 3, "SAU": 2 },
  { "ARG": 17, "BRA": 13, "MEX": 11, "CHL": 6, "COL": 4, "URY": 3, "PER": 3, "USA": 8, "ESP": 6, "ITA": 3, "DEU": 4, "FRA": 3, "GBR": 5, "CHN": 3, "KOR": 2, "SAU": 1 },
  { "ARG": 19, "BRA": 14, "MEX": 13, "CHL": 8, "COL": 5, "URY": 3, "PER": 4, "USA": 10, "ESP": 7, "ITA": 4, "DEU": 5, "FRA": 3, "GBR": 6, "CHN": 4, "KOR": 4, "SAU": 2 },
  { "ARG": 16, "BRA": 12, "MEX": 10, "CHL": 6, "COL": 4, "URY": 2, "PER": 3, "USA": 9, "ESP": 5, "ITA": 3, "DEU": 4, "FRA": 3, "GBR": 5, "CHN": 3, "KOR": 2, "SAU": 3 },
  { "ARG": 22, "BRA": 17, "MEX": 15, "CHL": 9, "COL": 7, "URY": 5, "PER": 4, "ECU": 3, "BOL": 3, "PRY": 2, "USA": 12, "ESP": 9, "ITA": 6, "DEU": 7, "FRA": 5, "GBR": 8, "CHN": 6, "KOR": 5, "SAU": 4, "VNM": 2, "TUR": 2 },
  { "ARG": 8, "ESP": 2, "FRA": 2, "DEU": 2, "ITA": 2, "SAU": 3, "PER": 2, "CHN": 1, "USA": 1, "BRA": 1, "CHL": 1, "ECU": 1, "GTM": 1, "MAR": 1, "SRB": 1, "CPV": 1 },
  { "ARG": 14, "BRA": 3, "PAN": 1, "CHL": 1, "ECU": 1, "USA": 1, "ESP": 1, "THA": 1, "GBR": 1 },
  {}
];

const nombresPaisesES = {
  "ARG": "Argentina", "BRA": "Brasil", "MEX": "México", "CHL": "Chile",
  "COL": "Colombia", "URY": "Uruguay", "PER": "Perú", "ECU": "Ecuador",
  "BOL": "Bolivia", "PRY": "Paraguay", "USA": "Estados Unidos", "CAN": "Canadá",
  "ESP": "España", "ITA": "Italia", "DEU": "Alemania", "FRA": "Francia",
  "PRT": "Portugal", "GBR": "Reino Unido", "CHN": "China", "KOR": "Corea del Sur",
  "SAU": "Arabia Saudita", "VNM": "Vietnam", "TUR": "Turquía",
  "GTM": "Guatemala", "MAR": "Marruecos", "SRB": "Serbia",
  "CPV": "Cabo Verde", "PAN": "Panamá", "THA": "Tailandia",
  "CUB": "Cuba", "NIC": "Nicaragua", "CRI": "Costa Rica", "SLV": "El Salvador",
  "HND": "Honduras", "MOZ": "Mozambique", "TWN": "Taiwán", "MUS": "Mauricio",
  "ZAF": "Sudáfrica", "ISR": "Israel", "HTI": "Haití", "LBR": "Liberia",
  "KNA": "San Cristóbal y Nieves", "TTO": "Trinidad y Tobago", "JPN": "Japón",
  "OMN": "Omán", "JOR": "Jordania", "AGO": "Angola", "LBN": "Líbano",
  "TZA": "Tanzania", "RUS": "Rusia", "IND": "India", "MYS": "Malasia",
  "AUS": "Australia", "ATG": "Antigua y Barbuda",
  "AUT": "Austria", "BEL": "Bélgica", "BGR": "Bulgaria", "HRV": "Croacia",
  "CYP": "Chipre", "CZE": "República Checa", "DNK": "Dinamarca", "EST": "Estonia",
  "FIN": "Finlandia", "GRC": "Grecia", "HUN": "Hungría", "IRL": "Irlanda",
  "LVA": "Letonia", "LTU": "Lituania", "LUX": "Luxemburgo", "MLT": "Malta",
  "NLD": "Países Bajos", "POL": "Polonia", "ROU": "Rumania", "SVK": "Eslovaquia",
  "SVN": "Eslovenia", "SWE": "Suecia", "IDN": "Indonesia", "PHL": "Filipinas",
  "SGP": "Singapur", "KHM": "Camboya", "LAO": "Laos", "MMR": "Myanmar", "BRN": "Brunéi"
};

// Novedades Regulatorias Acumuladas de Años Anteriores (DF-Vig Reg2024-25)
const novedadesHistoricasAnual = {"2024": {"total": 498, "paises": {"PAN": 9, "SLV": 3, "ARG": 186, "CHN": 2, "COL": 8, "NIC": 6, "VNM": 3, "USA": 9, "BRA": 65, "GBR": 15, "TUR": 1, "THA": 5, "PRY": 4, "ECU": 11, "TZA": 1, "CUB": 8, "BOL": 5, "ZAF": 2, "PER": 7, "CAN": 16, "LBN": 1, "KOR": 2, "JPN": 1, "TWN": 2, "CPV": 2, "CRI": 3, "AGO": 1, "MOZ": 3, "PRT": 1, "MUS": 2, "JOR": 1, "OMN": 1, "LBR": 1, "MAR": 1, "TTO": 1, "HND": 2, "GTM": 1, "HTI": 1, "ISR": 2, "KNA": 1, "ESP": 1}, "bloques": {"UE": 101}}, "2025": {"total": 555, "paises": {"ARG": 229, "BRA": 53, "USA": 20, "PER": 27, "CAN": 9, "GBR": 13, "AGO": 5, "URY": 6, "PAN": 10, "ISR": 4, "MEX": 13, "PRY": 21, "ECU": 10, "ZAF": 2, "MOZ": 1, "CHN": 5, "GTM": 2, "CUB": 4, "BOL": 3, "ATG": 1, "COL": 9, "JPN": 6, "MYS": 1, "SLV": 4, "THA": 3, "ESP": 7, "NIC": 4, "JOR": 1, "CRI": 3, "RUS": 2, "IND": 2, "TWN": 1, "HND": 3, "AUS": 1, "KOR": 1, "CHL": 1}, "bloques": {"UE": 64, "SIECA": 3, "ASEAN": 1}}};

const miembrosBloquesMapa = {
  UE: ['AUT','BEL','BGR','HRV','CYP','CZE','DNK','EST','FIN','FRA','DEU','GRC','HUN','IRL','ITA','LVA','LTU','LUX','MLT','NLD','POL','PRT','ROU','SVK','SVN','ESP','SWE'],
  SIECA: ['CRI','SLV','GTM','HND','NIC','PAN'],
  ASEAN: ['BRN','KHM','IDN','LAO','MYS','MMR','PHL','SGP','THA','VNM']
};

function consolidarNovedades(indices) {
  const result = {};
  indices.forEach(idx => {
    const novs = novedadesPorMes[idx] || {};
    Object.entries(novs).forEach(([pais, cant]) => {
      result[pais] = (result[pais] || 0) + cant;
    });
  });
  return result;
}

const novedadesPorTrimestre = {
  "Q1": consolidarNovedades([0, 1, 2]),
  "Q2": consolidarNovedades([3, 4, 5]),
  "Q3": consolidarNovedades([6, 7, 8]),
  "Q4": consolidarNovedades([9, 10, 11])
};

// Consolidación trimestral automática
function calcularDatosTrimestre(mesesIndices) {
  let solicIng = 0, solicSol = 0, solicSla = 0;
  let tareasIng = 0, tareasFin = 0, tareasOntime = 0;
  let sncMesTotal = 0, sncMesNoVenc = 0, sncMesVenc = 0;
  let horasProc = [0, 0, 0, 0, 0];

  mesesIndices.forEach(idx => {
    const m = dataPorMes[idx];
    solicIng += m.solicIng;
    solicSol += m.solicSol;
    solicSla += m.solicSla;
    tareasIng += m.tareasIng;
    tareasFin += m.tareasFin;
    tareasOntime += m.tareasOntime;
    sncMesTotal += m.sncMesTotal;
    sncMesNoVenc += m.sncMesNoVenc;
    sncMesVenc += m.sncMesVenc;
    for (let i = 0; i < 5; i++) horasProc[i] += m.horasProc[i];
  });

  const ultimoMesConDatos = [...mesesIndices].reverse().find(idx => dataPorMes[idx].solicIng > 0) ?? mesesIndices[0];
  const last = dataPorMes[ultimoMesConDatos];

  return {
    solicIng, solicSol, solicSla,
    tareasIng, tareasFin, tareasOntime,
    infullGlobal: solicIng > 0 ? Number(((solicSol / solicIng) * 100).toFixed(1)) : 0,
    ontimeGlobal: solicIng > 0 ? Number(((solicSla / solicIng) * 100).toFixed(1)) : 0,
    infullProc: last.infullProc,
    ontimeProc: last.ontimeProc,
    sncMesTotal, sncMesNoVenc, sncMesVenc,
    sncTotal: last.sncTotal, sncNoVenc: last.sncNoVenc, sncVenc: last.sncVenc, sncFinVenc: last.sncFinVenc,
    horasProc,
    areasLabels: last.areasLabels,
    areasSolic: last.areasSolic,
    areasHoras: last.areasHoras
  };
}

const dataTrimestres = {
  "Q1": calcularDatosTrimestre([0, 1, 2]),
  "Q2": calcularDatosTrimestre([3, 4, 5]),
  "Q3": calcularDatosTrimestre([6, 7, 8]),
  "Q4": calcularDatosTrimestre([9, 10, 11])
};

// =========================================================================
// PLUGINS DE ETIQUETAS EN PUNTOS Y BARRAS
// =========================================================================
const pluginValoresEnBarras = {
  id: 'pluginValoresEnBarras',
  afterDatasetsDraw(chart) {
    const { ctx } = chart;
    chart.data.datasets.forEach((dataset, datasetIndex) => {
      const meta = chart.getDatasetMeta(datasetIndex);
      if (meta.hidden) return;
      meta.data.forEach((element, index) => {
        const val = dataset.data[index];
        if (val !== null && val !== undefined && val > 0) {
          ctx.save();
          ctx.fillStyle = '#1e293b';
          ctx.font = 'bold 11px Inter, sans-serif';
          ctx.textAlign = 'center';
          ctx.textBaseline = 'bottom';
          const txt = Number.isInteger(val) ? val.toString() : Number(val).toFixed(2).replace('.', ',');
          ctx.fillText(txt, element.x, element.y - 4);
          ctx.restore();
        }
      });
    });
  }
};

const pluginPorcentajeEnPuntos = {
  id: 'pluginPorcentajeEnPuntos',
  afterDatasetsDraw(chart) {
    const { ctx } = chart;
    chart.data.datasets.forEach((dataset, datasetIndex) => {
      if (dataset.borderDash && dataset.borderDash.length > 0) return; // omitir líneas de meta
      const meta = chart.getDatasetMeta(datasetIndex);
      if (meta.hidden) return;
      meta.data.forEach((element, index) => {
        const val = dataset.data[index];
        if (val !== null && val !== undefined) {
          const isFinal = chart.data.labels[index] && String(chart.data.labels[index]).startsWith('FINAL');
          ctx.save();
          ctx.fillStyle = isFinal ? '#b91c1c' : (dataset.borderColor || '#0f172a');
          ctx.font = isFinal ? 'bold 11px Inter, sans-serif' : '600 9.5px Inter, sans-serif';
          ctx.textAlign = 'center';
          ctx.textBaseline = 'bottom';
          const yOffset = datasetIndex === 1 ? 14 : -6;
          ctx.fillText(Number(val).toFixed(1) + '%', element.x, element.y + yOffset);
          ctx.restore();
        }
      });
    });
  }
};

// =========================================================================
// ESTADO GLOBAL Y REFERENCIAS A GRÁFICOS
// =========================================================================
let chartEvolDifusion, chartEvolAsesoramiento, chartEvolAdvocacy, chartEvolProyectos;
let chartSNCMes, chartSNCAcum, chartTiempoAses, chartTiempoAsesAcum;
let chartInfull, chartOntime, chartHoras, chartHorasReg, chartAreas, chartAreasAcum;

let modoFiltro = 'mes';
let currentSelectedMonth = 10; // Noviembre por defecto
let currentSelectedQuarter = 'Q4';
let modoMapa = 'periodo'; // 'periodo' | 'acumulado'

let mapaMundial = null;
let geojsonLayer = null;
let geojsonData = null;

function getMesCorte() {
  if (modoFiltro === 'mes') return currentSelectedMonth;
  return currentSelectedQuarter === 'Q1' ? 2 :
         currentSelectedQuarter === 'Q2' ? 5 :
         currentSelectedQuarter === 'Q3' ? 8 : 10;
}

// =========================================================================
// MAPA MUNDIAL
// =========================================================================
function getColorNovedades(d) {
  return d > 15 ? '#581c87' :
         d >= 10 ? '#7e22ce' :
         d >= 5  ? '#a855f7' :
         d >= 2  ? '#c084fc' :
         d >= 1  ? '#e9d5ff' :
                   '#e2e8f0';
}

async function initMapa() {
  const mapElement = document.getElementById('mapa-novedades');
  if (!mapElement) return;

  mapaMundial = L.map('mapa-novedades', {
    center: [20, 0],
    zoom: 2,
    minZoom: 1.5,
    maxZoom: 5,
    zoomControl: true,
    attributionControl: false
  });

  try {
    const res = await fetch('https://raw.githubusercontent.com/johan/world.geo.json/master/countries.geo.json');
    geojsonData = await res.json();
    actualizarCapaMapa();
  } catch (err) {
    console.error('Error al cargar GeoJSON mundial:', err);
  }
}

function actualizarCapaMapa() {
  if (!mapaMundial || !geojsonData) return;
  if (geojsonLayer) mapaMundial.removeLayer(geojsonLayer);

  const selectAnioMapa = document.getElementById('select-anio-mapa');
  const anioMapa = selectAnioMapa ? selectAnioMapa.value : '2026';
  const toggleWrapper = document.getElementById('map-toggle-wrapper');
  const titleMapa = document.getElementById('title-mapa-novedades');
  const subtitleMapa = document.getElementById('subtitle-mapa');
  const badgeTotal = document.getElementById('badge-total-novedades');
  const tagMapa = document.getElementById('tag-mapa');

  const mesCorte = getMesCorte();
  let datosPeriodo = {};
  let bloquesPeriodo = {};
  let totalPeriodo = 0;

  if (anioMapa === '2026') {
    if (toggleWrapper) toggleWrapper.style.display = 'flex';
    if (modoMapa === 'acumulado') {
      const indices = Array.from({ length: mesCorte + 1 }, (_, i) => i);
      datosPeriodo = consolidarNovedades(indices);
    } else {
      datosPeriodo = modoFiltro === 'mes'
        ? (novedadesPorMes[currentSelectedMonth] || {})
        : (novedadesPorTrimestre[currentSelectedQuarter] || {});
    }
    Object.values(datosPeriodo).forEach(cant => totalPeriodo += cant);

    const labelPer = modoFiltro === 'mes' ? nombresMeses[currentSelectedMonth] : currentSelectedQuarter;
    if (titleMapa) titleMapa.textContent = 'Vigilancia Regulatoria: Novedades por País';
    if (subtitleMapa) subtitleMapa.textContent = 'Pasa el cursor sobre cada país para consultar la cantidad registrada en el período.';
    if (tagMapa) {
      tagMapa.textContent = modoMapa === 'acumulado'
        ? `Acumulado Ene - ${nombresMesesAbrev[Math.min(mesCorte, 10)]} 2026`
        : labelPer;
    }
  } else {
    if (toggleWrapper) toggleWrapper.style.display = 'none';
    const hist = novedadesHistoricasAnual[anioMapa];
    if (hist) {
      datosPeriodo = hist.paises || {};
      bloquesPeriodo = hist.bloques || {};
      totalPeriodo = hist.total || 0;
    }
    const detalleBloques = Object.entries(bloquesPeriodo).map(([b, c]) => `${b}: ${c}`).join(' | ');
    if (titleMapa) titleMapa.textContent = `Vigilancia Regulatoria: Acumulado Anual ${anioMapa}`;
    if (subtitleMapa) {
      subtitleMapa.textContent = detalleBloques
        ? `Acumulado completo ${anioMapa} (incluye bloques regionales — ${detalleBloques}). Pasa el cursor sobre cada país.`
        : `Acumulado completo ${anioMapa}. Pasa el cursor sobre cada país.`;
    }
    if (tagMapa) tagMapa.textContent = `Acumulado ${anioMapa}`;
  }

  if (badgeTotal) badgeTotal.textContent = `Total Novedades: ${totalPeriodo}`;

  function obtenerInfoPais(iso) {
    const directo = datosPeriodo[iso] || 0;
    let extraBloques = 0;
    const etiquetasBloques = [];
    Object.entries(bloquesPeriodo).forEach(([bloque, cant]) => {
      if (miembrosBloquesMapa[bloque] && miembrosBloquesMapa[bloque].includes(iso)) {
        extraBloques += cant;
        etiquetasBloques.push(`Bloque ${bloque}: +${cant}`);
      }
    });
    return { directo, totalVisual: directo + extraBloques, etiquetasBloques };
  }

  geojsonLayer = L.geoJson(geojsonData, {
    style: feature => {
      const info = obtenerInfoPais(feature.id);
      return {
        fillColor: getColorNovedades(info.totalVisual),
        weight: 1,
        opacity: 1,
        color: '#cbd5e1',
        fillOpacity: 0.85
      };
    },
    onEachFeature: (feature, layer) => {
      const iso = feature.id;
      const nombreES = nombresPaisesES[iso] || feature.properties.name;
      const info = obtenerInfoPais(iso);

      const bloqueHtml = info.etiquetasBloques.length > 0
        ? `<span>${info.etiquetasBloques.join(' · ')}</span>`
        : '';

      layer.bindTooltip(`
        <div class="map-tooltip-content">
          <strong>${nombreES}</strong>
          <span>Novedades país: <b>${info.directo}</b></span>
          ${bloqueHtml}
        </div>
      `, { sticky: true, direction: 'auto', className: 'custom-map-tooltip' });

      layer.on({
        mouseover: e => {
          e.target.setStyle({ weight: 2.5, color: '#0284c7', fillOpacity: 0.95 });
          if (!L.Browser.ie && !L.Browser.opera && !L.Browser.edge) e.target.bringToFront();
        },
        mouseout: e => geojsonLayer.resetStyle(e.target)
      });
    }
  }).addTo(mapaMundial);
}

// =========================================================================
// TREEMAPS
// =========================================================================
function renderTreemap(containerId, items, factorEscala = 1) {
  const container = document.getElementById(containerId);
  if (!container) return;
  container.innerHTML = '';

  const total = items.reduce((acc, curr) => acc + (curr.valor * factorEscala), 0);
  items.forEach(item => {
    const valCalculado = Math.round(item.valor * factorEscala);
    if (valCalculado <= 0) return;

    const peso = (valCalculado / total) * 100;
    const box = document.createElement('div');
    box.className = 'treemap-node';
    box.style.backgroundColor = item.color;
    box.style.flexBasis = `calc(${Math.max(peso * 1.8, 14)}% - 6px)`;
    box.style.flexGrow = (peso / 4).toFixed(2);
    box.innerHTML = `<span class="tm-label">${item.label}</span><span class="tm-val">${valCalculado}</span>`;
    container.appendChild(box);
  });
}

// =========================================================================
// INICIALIZACIÓN DE GRÁFICOS
// =========================================================================
const metasEvolProcesoPorAnio = {
  difusion: {
    2026: { infull: 99.6, ontime: 81.0 },
    2025: { infull: 99.0, ontime: 72.0 },
    2024: { infull: 97.0, ontime: 72.0 },
    2023: { infull: 80.0, ontime: 70.0 }
  },
  asesoramiento: {
    2026: { infull: 100.0, ontime: 91.0 },
    2025: { infull: 99.0,  ontime: 82.0 },
    2024: { infull: 96.0,  ontime: 75.0 },
    2023: { infull: 99.0,  ontime: 70.0 }
  },
  advocacy: {
    2026: { infull: 100.0, ontime: null },
    2025: { infull: 100.0, ontime: null },
    2024: { infull: 100.0, ontime: 100.0 },
    2023: { infull: 100.0, ontime: 100.0 }
  },
  proyectos: {
    2026: { infull: 100.0, ontime: null },
    2025: { infull: 100.0, ontime: null },
    2024: { infull: 100.0, ontime: 100.0 },
    2023: { infull: 90.0,  ontime: 80.0 }
  }
};

// Metas por año para gráficos secundarios INFULL y ONTIME por proceso
// Orden: [Advocacy, Asesoramiento a Clientes, Difusión del conocimiento, Mejora Continua, Participación en proyectos y comites, GLOBAL]
const metasInfullProcPorAnio = {
  2026: [100, 100, 99.6, 98.0, 100, 100],
  2025: [100, 99.0, 99.0, 98.0, 100, 98.0],
  2024: [100, 96.0, 97.0, 97.0, 100, 97.0],
  2023: [100, 99.0, 80.0, 90.0, 90.0, 85.0],
  2022: [100, 80.0, 80.0, 90.0, 90.0, 85.0]
};

const metasOntimeProcPorAnio = {
  2026: [null, 91.0, 81.0, null, null, 87.0],
  2025: [null, 82.0, 72.0, null, null, 87.0],
  2024: [100,  75.0, 72.0, 90.0, 100,  87.0],
  2023: [100,  70.0, 70.0, 85.0, 80.0, 75.0],
  2022: [100,  70.0, 70.0, 85.0, 80.0, 75.0]
};

function crearConfigEvolutivo(conOntime, metaInfull, metaOntime = null, yMin = 30) {
  const datasets = [
    {
      label: 'INFULL %',
      data: [],
      borderColor: '#0284c7',
      backgroundColor: 'rgba(2, 132, 199, 0.1)',
      borderWidth: 2.5,
      tension: 0.25,
      pointRadius: ctx => (ctx.chart.data.labels[ctx.dataIndex] && String(ctx.chart.data.labels[ctx.dataIndex]).startsWith('FINAL') ? 7 : 4),
      pointBackgroundColor: ctx => (ctx.chart.data.labels[ctx.dataIndex] && String(ctx.chart.data.labels[ctx.dataIndex]).startsWith('FINAL') ? '#dc2626' : '#0284c7')
    }
  ];

  if (conOntime) {
    datasets.push({
      label: 'ONTIME %',
      data: [],
      borderColor: '#f59e0b',
      backgroundColor: 'rgba(245, 158, 11, 0.1)',
      borderWidth: 2.5,
      tension: 0.25,
      pointRadius: ctx => (ctx.chart.data.labels[ctx.dataIndex] && String(ctx.chart.data.labels[ctx.dataIndex]).startsWith('FINAL') ? 7 : 4),
      pointBackgroundColor: ctx => (ctx.chart.data.labels[ctx.dataIndex] && String(ctx.chart.data.labels[ctx.dataIndex]).startsWith('FINAL') ? '#dc2626' : '#f59e0b')
    });
  }

  datasets.push({
    label: `Meta INFULL (${metaInfull}%)`,
    data: [],
    borderColor: '#d97706',
    borderDash: [5, 5],
    borderWidth: 1.8,
    pointRadius: 0,
    fill: false
  });

  if (conOntime && metaOntime !== null) {
    datasets.push({
      label: `Meta ONTIME (${metaOntime}%)`,
      data: [],
      borderColor: '#dc2626',
      borderDash: [5, 5],
      borderWidth: 1.8,
      pointRadius: 0,
      fill: false
    });
  }

  return {
    type: 'line',
    plugins: [pluginPorcentajeEnPuntos],
    data: { labels: [], datasets },
    options: {
      responsive: true,
      maintainAspectRatio: false,
      layout: { padding: { top: 24, bottom: 10, left: 6, right: 16 } },
      scales: {
        y: { min: yMin, max: 112, ticks: { callback: v => (v <= 100 ? v + '%' : '') }, grid: { color: 'rgba(0,0,0,0.05)' } },
        x: { grid: { display: false } }
      },
      plugins: {
        legend: { position: 'top', labels: { boxWidth: 10, font: { size: 11, weight: '600' } } }
      }
    }
  };
}

function initCharts() {
  // --- PESTAÑA PRINCIPAL ---
  chartEvolDifusion = new Chart(document.getElementById('chartEvolDifusion'), crearConfigEvolutivo(true, 99.6, 81.0, 40));
  chartEvolAsesoramiento = new Chart(document.getElementById('chartEvolAsesoramiento'), crearConfigEvolutivo(true, 100, 91.0, 40));
  chartEvolAdvocacy = new Chart(document.getElementById('chartEvolAdvocacy'), crearConfigEvolutivo(false, 100, null, 0));
  chartEvolProyectos = new Chart(document.getElementById('chartEvolProyectos'), crearConfigEvolutivo(false, 100, null, 0));

  chartSNCMes = new Chart(document.getElementById('chartSNCMes'), {
    type: 'bar',
    plugins: [pluginValoresEnBarras],
    data: {
      labels: ['SNC Total', 'No Vencido', 'Vencido (SLA)'],
      datasets: [{ label: 'Cantidad Período', data: [], backgroundColor: ['#0284c7', '#16a34a', '#dc2626'], borderRadius: 6 }]
    },
    options: {
      responsive: true, maintainAspectRatio: false,
      layout: { padding: { top: 22 } },
      scales: { y: { beginAtZero: true, grid: { color: 'rgba(0,0,0,0.05)' } }, x: { grid: { display: false } } },
      plugins: { legend: { display: false } }
    }
  });

  chartSNCAcum = new Chart(document.getElementById('chartSNCAcum'), {
    type: 'bar',
    plugins: [pluginValoresEnBarras],
    data: {
      labels: ['SNC Acumulado', 'No Vencido', 'Vencido (SLA)'],
      datasets: [{ label: 'Cantidad Acumulada', data: [], backgroundColor: ['#6366f1', '#10b981', '#dc2626'], borderRadius: 6 }]
    },
    options: {
      responsive: true, maintainAspectRatio: false,
      layout: { padding: { top: 22 } },
      scales: { y: { beginAtZero: true, grid: { color: 'rgba(0,0,0,0.05)' } }, x: { grid: { display: false } } },
      plugins: { legend: { display: false } }
    }
  });

  chartTiempoAses = new Chart(document.getElementById('chartTiempoAses'), {
    type: 'bar',
    plugins: [pluginValoresEnBarras],
    data: {
      labels: ['Asesoramiento a Clientes'],
      datasets: [{ label: 'Días Promedio', data: [], backgroundColor: 'rgba(217, 119, 6, 0.55)', borderColor: '#d97706', borderWidth: 1.5, borderRadius: 6, barPercentage: 0.45 }]
    },
    options: {
      responsive: true, maintainAspectRatio: false,
      layout: { padding: { top: 24 } },
      scales: { y: { beginAtZero: true, ticks: { callback: v => v + ' d' }, grid: { color: 'rgba(0,0,0,0.05)' } }, x: { grid: { display: false } } },
      plugins: { legend: { display: false } }
    }
  });

  chartTiempoAsesAcum = new Chart(document.getElementById('chartTiempoAsesAcum'), {
    type: 'line',
    data: {
      labels: nombresMesesAbrev,
      datasets: [{
        label: 'Asesoramiento Acumulado (Días)',
        data: [],
        borderColor: '#d97706',
        backgroundColor: 'rgba(217, 119, 6, 0.12)',
        borderWidth: 2.5,
        fill: true,
        tension: 0.25,
        pointRadius: 4
      }]
    },
    options: {
      responsive: true, maintainAspectRatio: false,
      scales: { y: { beginAtZero: true, ticks: { callback: v => v + ' d' }, grid: { color: 'rgba(0,0,0,0.05)' } }, x: { grid: { display: false } } }
    }
  });

  // --- PESTAÑA SECUNDARIA ---
  chartInfull = new Chart(document.getElementById('chartInfullProceso'), {
    data: {
      labels: procesosLabels,
      datasets: [
        { type: 'line', label: 'META INFULL', data: metasInfullProc, borderColor: '#16a34a', backgroundColor: '#16a34a', borderWidth: 2.5, pointRadius: 2.5, tension: 0, fill: false, order: 1 },
        { type: 'bar', label: 'INFULL', data: [], backgroundColor: '#93c5fd', borderColor: '#60a5fa', borderWidth: 1, borderRadius: 4, barPercentage: 0.55, order: 2 }
      ]
    },
    options: {
      responsive: true, maintainAspectRatio: false,
      scales: { y: { min: 0, max: 110, ticks: { stepSize: 20, callback: v => (v <= 100 ? v + ' %' : '') } }, x: { grid: { display: false }, ticks: { maxRotation: 35, minRotation: 25, font: { size: 10 } } } },
      plugins: { legend: { position: 'bottom', labels: { usePointStyle: true, boxWidth: 6, font: { size: 11 } } } }
    }
  });

  chartOntime = new Chart(document.getElementById('chartOntimeProceso'), {
    data: {
      labels: procesosLabels,
      datasets: [
        { type: 'line', label: 'META ONTIME', data: metasOntimeProc, borderColor: '#22c55e', backgroundColor: '#22c55e', borderWidth: 2.5, pointRadius: 2.5, tension: 0, fill: false, spanGaps: false, order: 1 },
        { type: 'bar', label: 'ONTIME', data: [], backgroundColor: '#fb923c', borderColor: '#f97316', borderWidth: 1, borderRadius: 4, barPercentage: 0.55, order: 2 }
      ]
    },
    options: {
      responsive: true, maintainAspectRatio: false,
      scales: { y: { min: 0, max: 110, ticks: { stepSize: 20, callback: v => (v <= 100 ? v + ' %' : '') } }, x: { grid: { display: false }, ticks: { maxRotation: 35, minRotation: 25, font: { size: 10 } } } },
      plugins: { legend: { position: 'bottom', labels: { usePointStyle: true, boxWidth: 6, font: { size: 11 } } } }
    }
  });



  chartHoras = new Chart(document.getElementById('chartHorasProceso'), {
    type: 'doughnut',
    data: {
      labels: ['Advocacy', 'Asesoramiento', 'Difusión', 'Mejora Continua', 'Proyectos'],
      datasets: [{ data: [], backgroundColor: ['#94a3b8', '#0284c7', '#06b6d4', '#64748b', '#d97706'], borderColor: '#ffffff', borderWidth: 2 }]
    },
    options: { responsive: true, maintainAspectRatio: false, plugins: { tooltip: { callbacks: { label: ctx => ` ${ctx.label}: ${ctx.raw} hs` } } } }
  });

  chartHorasReg = new Chart(document.getElementById('chartHorasRegistradas'), {
    type: 'line',
    data: {
      labels: nombresMesesAbrev,
      datasets: [{
        label: '% Horas Registradas',
        data: [],
        borderColor: '#16a34a',
        backgroundColor: 'rgba(22, 163, 74, 0.10)',
        borderWidth: 2.5,
        fill: true,
        tension: 0.3,
        pointRadius: ctx => (ctx.dataIndex === currentSelectedMonth && ctx.raw !== null ? 7 : 4),
        pointBackgroundColor: ctx => (ctx.dataIndex === currentSelectedMonth ? '#fff' : '#16a34a')
      }]
    },
    options: {
      responsive: true, maintainAspectRatio: false,
      scales: { y: { min: 40, max: 130, ticks: { callback: v => v + '%' }, grid: { color: 'rgba(0,0,0,0.05)' } }, x: { grid: { display: false } } }
    }
  });

  chartAreas = new Chart(document.getElementById('chartAreasClientes'), {
    type: 'bar',
    plugins: [pluginValoresEnBarras],
    data: {
      labels: [],
      datasets: [
        { label: '% Solicitudes Recibidas', data: [], backgroundColor: '#06b6d4', borderColor: '#0891b2', borderWidth: 1, borderRadius: 4 }
      ]
    },
    options: {
      responsive: true, maintainAspectRatio: false,
      layout: { padding: { top: 20 } },
      scales: { y: { beginAtZero: true, ticks: { callback: v => v + '%' } }, x: { grid: { display: false }, ticks: { maxRotation: 35, minRotation: 25, font: { size: 10 } } } },
      plugins: { legend: { display: false } }
    }
  });

  chartAreasAcum = new Chart(document.getElementById('chartAreasClientesAcum'), {
    type: 'bar',
    plugins: [pluginValoresEnBarras],
    data: {
      labels: areasClientesAcumData.labels,
      datasets: [
        { label: '% Solicitudes Recibidas', data: areasClientesAcumData.solic, backgroundColor: '#6366f1', borderColor: '#4f46e5', borderWidth: 1, borderRadius: 4 }
      ]
    },
    options: {
      responsive: true, maintainAspectRatio: false,
      layout: { padding: { top: 20 } },
      scales: { y: { beginAtZero: true, ticks: { callback: v => v + '%' } }, x: { grid: { display: false }, ticks: { maxRotation: 35, minRotation: 25, font: { size: 10 } } } },
      plugins: { legend: { display: false } }
    }
  });
}

// =========================================================================
// ACTUALIZACIÓN DE LOS 4 EVOLUTIVOS POR PROCESO Y AÑO
// =========================================================================
function actualizarEvolutivoProceso(clave, chartObj, selectId, tagId, noteId, conOntime) {
  const anio = parseInt(document.getElementById(selectId).value, 10);
  const tagEl = document.getElementById(tagId);
  const noteEl = document.getElementById(noteId);
  const mesCorte = getMesCorte();
  const metas = (metasEvolProcesoPorAnio[clave] && metasEvolProcesoPorAnio[clave][anio]) || metasEvolProcesoPorAnio[clave][2026];

  if (anio === 2026) {
    chartObj.data.labels = nombresMesesAbrev;
    const infullData = evol2026[clave].infull.map((v, i) => (i <= mesCorte ? v : null));
    chartObj.data.datasets[0].data = infullData;
    if (conOntime) {
      const ontimeData = evol2026[clave].ontime.map((v, i) => (i <= mesCorte ? v : null));
      chartObj.data.datasets[1].data = ontimeData;
      chartObj.data.datasets[2].label = `Meta INFULL (${metas.infull}%)`;
      chartObj.data.datasets[2].data = Array(nombresMesesAbrev.length).fill(metas.infull);
      chartObj.data.datasets[3].label = `Meta ONTIME (${metas.ontime}%)`;
      chartObj.data.datasets[3].data = Array(nombresMesesAbrev.length).fill(metas.ontime);
    } else {
      chartObj.data.datasets[1].label = `Meta INFULL (${metas.infull}%)`;
      chartObj.data.datasets[1].data = Array(nombresMesesAbrev.length).fill(metas.infull);
    }
    if (tagEl) tagEl.textContent = `Ene - ${nombresMesesAbrev[Math.min(mesCorte, 10)]} 2026`;
    if (noteEl) noteEl.textContent = 'Evolución mensual 2026';
  } else {
    const hist = historicoProcesosTrimestral[clave][anio];
    chartObj.data.labels = hist.labels;
    chartObj.data.datasets[0].data = hist.infull;
    if (conOntime) {
      chartObj.data.datasets[1].data = hist.ontime;
      chartObj.data.datasets[2].label = `Meta INFULL (${metas.infull}%)`;
      chartObj.data.datasets[2].data = Array(hist.labels.length).fill(metas.infull);
      chartObj.data.datasets[3].label = `Meta ONTIME (${metas.ontime}%)`;
      chartObj.data.datasets[3].data = Array(hist.labels.length).fill(metas.ontime);
      if (noteEl) noteEl.textContent = `Cierre ${anio} — INFULL: ${hist.finalInfull}% | ONTIME: ${hist.finalOntime}%`;
    } else {
      chartObj.data.datasets[1].label = `Meta INFULL (${metas.infull}%)`;
      chartObj.data.datasets[1].data = Array(hist.labels.length).fill(metas.infull);
      if (noteEl) noteEl.textContent = `Cierre ${anio} — INFULL Final: ${hist.finalInfull}%`;
    }
    if (tagEl) tagEl.textContent = `Año ${anio} (Trim. + Final)`;
  }
  chartObj.update();
}

function actualizarKPIReclamos() {
  const anio = parseInt(document.getElementById('select-anio-reclamos').value, 10);
  const cardEl = document.getElementById('card-reclamos');
  const valEl = document.getElementById('kpi-reclamos');
  const subEl = document.getElementById('kpi-reclamos-sub');
  const mesCorte = getMesCorte();
  let cantidad = 0;

  if (anio === 2026) {
    for (let i = 0; i <= mesCorte; i++) cantidad += dataPorMes[i].reclamos;
    valEl.textContent = cantidad;
    subEl.textContent = `Acumulado Ene - ${nombresMesesAbrev[Math.min(mesCorte, 10)]} 2026`;
  } else {
    const h = historicoReclamosAnual[anio];
    cantidad = h.cant;
    valEl.textContent = cantidad;
    subEl.textContent = `Dato final ${anio} (Índice: ${h.pct})`;
  }

  if (cardEl) {
    if (cantidad > 0) {
      cardEl.classList.add('danger');
      subEl.classList.add('neg');
    } else {
      cardEl.classList.remove('danger');
      subEl.classList.remove('neg');
    }
  }
}

function actualizarKPIFelicitaciones() {
  const anio = parseInt(document.getElementById('select-anio-felicitaciones').value, 10);
  const valEl = document.getElementById('kpi-felicitaciones');
  const subEl = document.getElementById('kpi-felicitaciones-sub');
  const mesCorte = getMesCorte();

  if (anio === 2026) {
    let acum = 0;
    for (let i = 0; i <= mesCorte; i++) acum += dataPorMes[i].felicitaciones;
    valEl.textContent = acum;
    subEl.textContent = `Acumulado Ene - ${nombresMesesAbrev[Math.min(mesCorte, 10)]} 2026`;
  } else {
    valEl.textContent = historicoFelicitacionesAnual[anio];
    subEl.textContent = `Dato final ${anio}`;
  }
}

function actualizarKPISncAnio() {
  const selectEl = document.getElementById('select-anio-snc-anio');
  if (!selectEl) return;
  const anio = parseInt(selectEl.value, 10);
  const cardEl = document.getElementById('card-snc-anio');
  const valEl = document.getElementById('kpi-snc-anio');
  const subEl = document.getElementById('kpi-snc-anio-sub');
  const mesCorte = getMesCorte();
  let cantidad = 0;

  if (anio === 2026) {
    for (let i = 0; i <= mesCorte; i++) cantidad += (dataPorMes[i].sncAnio || 0);
    valEl.textContent = cantidad;
    subEl.textContent = `Acumulado Ene - ${nombresMesesAbrev[Math.min(mesCorte, 10)]} 2026`;
  } else {
    const h = historicoSNCAnual[anio];
    cantidad = h.cant;
    valEl.textContent = cantidad;
    subEl.textContent = `Dato final ${anio} (Índice: ${h.pct})`;
  }

  if (cardEl) {
    if (cantidad > 0) {
      cardEl.classList.add('danger');
      subEl.classList.add('neg');
    } else {
      cardEl.classList.remove('danger');
      subEl.classList.remove('neg');
    }
  }
}

function actualizarTiempoAses() {
  const anio = parseInt(document.getElementById('select-anio-tiempo').value, 10);
  const tagEl = document.getElementById('tag-tiempo-ases');
  const noteEl = document.getElementById('note-tiempo-ases');
  const mesCorte = getMesCorte();

  if (anio === 2026) {
    let valor = 0;
    if (modoFiltro === 'mes') {
      valor = evol2026.tiempoAses[currentSelectedMonth] ?? 0;
      if (tagEl) tagEl.textContent = nombresMeses[currentSelectedMonth];
    } else {
      const mesesTrim = currentSelectedQuarter === 'Q1' ? [0,1,2] :
                        currentSelectedQuarter === 'Q2' ? [3,4,5] :
                        currentSelectedQuarter === 'Q3' ? [6,7,8] : [9,10];
      const vals = mesesTrim.map(m => evol2026.tiempoAses[m]).filter(v => v !== null && v !== undefined);
      valor = vals.length ? Number((vals.reduce((a,b) => a+b, 0) / vals.length).toFixed(2)) : 0;
      if (tagEl) tagEl.textContent = currentSelectedQuarter;
    }
    chartTiempoAses.data.labels = ['Asesoramiento a Clientes'];
    chartTiempoAses.data.datasets[0].data = [valor];
    if (noteEl) noteEl.textContent = 'Promedio del período seleccionado (2026)';
  } else {
    const valFinal = historicoTiempoAsesAnual[anio];
    chartTiempoAses.data.labels = [`Cierre Final ${anio}`];
    chartTiempoAses.data.datasets[0].data = [valFinal];
    if (tagEl) tagEl.textContent = `Final ${anio}`;
    if (noteEl) noteEl.textContent = `Valor final anual ${anio}: ${valFinal} días`;
  }
  chartTiempoAses.update();
}

// =========================================================================
// ACTUALIZACIÓN GENERAL DEL TABLERO
// =========================================================================
function actualizarHorasProceso() {
  const selectEl = document.getElementById('select-anio-horas-proc');
  const anio = selectEl ? parseInt(selectEl.value, 10) : 2026;
  const tagEl = document.getElementById('tag-horas');

  if (anio === 2026) {
    const d = modoFiltro === 'mes' ? dataPorMes[currentSelectedMonth] : dataTrimestres[currentSelectedQuarter];
    const labelPeriodo = modoFiltro === 'mes' ? nombresMeses[currentSelectedMonth] : currentSelectedQuarter;
    chartHoras.data.datasets[0].data = d.horasProc;
    if (tagEl) tagEl.textContent = labelPeriodo;
  } else {
    chartHoras.data.datasets[0].data = historicoHorasProcesoAnual[anio] || [0, 0, 0, 0, 0];
    if (tagEl) tagEl.textContent = `Final ${anio}`;
  }
  chartHoras.update();
}

function actualizarBotonVolverKpis() {
  const btn = document.getElementById('btn-volver-kpis');
  const tabPrincipales = document.getElementById('tab-principales');
  const tabSecundarios = document.getElementById('tab-secundarios');
  const seccionKpis = document.getElementById('seccion-kpis-principales');
  const topbar = document.querySelector('.topbar');
  if (!btn || !tabPrincipales) return;

  const estaEnPrincipales = tabPrincipales.classList.contains('active');
  const estaEnSecundarios = tabSecundarios && tabSecundarios.classList.contains('active');

  if (estaEnPrincipales && seccionKpis) {
    btn.innerHTML = '&#8593; Volver a ver datos principales';
    btn.setAttribute('aria-label', 'Volver a ver datos principales');
    const topbarBottom = topbar ? topbar.getBoundingClientRect().bottom : 180;
    const kpiBottom = seccionKpis.getBoundingClientRect().bottom;
    if (kpiBottom < topbarBottom) {
      btn.classList.add('visible');
    } else {
      btn.classList.remove('visible');
    }
  } else if (estaEnSecundarios) {
    btn.innerHTML = '&#8593; Volver al principio';
    btn.setAttribute('aria-label', 'Volver al principio');
    if (window.scrollY > 220) {
      btn.classList.add('visible');
    } else {
      btn.classList.remove('visible');
    }
  } else {
    btn.classList.remove('visible');
  }
}

function actualizarKPISolicAcum() {
  const mesCorte = getMesCorte();
  const sel = document.getElementById('select-anio-solic-acum');
  const anio = sel ? sel.value : '2026';
  const valEl = document.getElementById('kpi-solic-acum');
  const subEl = document.getElementById('kpi-solic-acum-sub');

  if (anio === '2026') {
    let ing = 0, sol = 0, sla = 0;
    for (let i = 0; i <= mesCorte; i++) {
      ing += dataPorMes[i].solicIng;
      sol += dataPorMes[i].solicSol;
      sla += dataPorMes[i].solicSla;
    }
    valEl.textContent = ing;
    subEl.textContent = `${sol} Finalizadas (${sla} a tiempo)`;
  } else {
    const h = historicoInformesAnuales[anio].solic;
    valEl.textContent = h.ing;
    subEl.textContent = `${h.sol} Finalizadas (${h.sla} a tiempo) — Final ${anio}`;
  }
}

function actualizarKPITareasAcum() {
  const mesCorte = getMesCorte();
  const sel = document.getElementById('select-anio-tareas-acum');
  const anio = sel ? sel.value : '2026';
  const valEl = document.getElementById('kpi-tareas-acum');
  const subEl = document.getElementById('kpi-tareas-acum-sub');

  if (anio === '2026') {
    let ing = 0, fin = 0, on = 0;
    for (let i = 0; i <= mesCorte; i++) {
      ing += dataPorMes[i].tareasIng;
      fin += dataPorMes[i].tareasFin;
      on += dataPorMes[i].tareasOntime;
    }
    valEl.textContent = ing;
    subEl.textContent = `${fin} Finalizadas (${on} a tiempo)`;
  } else {
    const h = historicoInformesAnuales[anio].tareas;
    valEl.textContent = h.ing;
    subEl.textContent = `${h.fin} Finalizadas (${h.ontime} a tiempo) — Final ${anio}`;
  }
}

function actualizarInfullProceso() {
  const sel = document.getElementById('select-anio-infull-proc');
  const anio = sel ? sel.value : '2026';
  const tagEl = document.getElementById('tag-infull');
  const metasAnio = metasInfullProcPorAnio[anio] || metasInfullProc;
  chartInfull.data.datasets[0].data = metasAnio;

  if (anio === '2026') {
    const d = modoFiltro === 'mes' ? dataPorMes[currentSelectedMonth] : dataTrimestres[currentSelectedQuarter];
    const labelPeriodo = modoFiltro === 'mes' ? nombresMeses[currentSelectedMonth] : currentSelectedQuarter;
    chartInfull.data.datasets[1].data = d.infullProc;
    if (tagEl) tagEl.textContent = labelPeriodo;
  } else {
    chartInfull.data.datasets[1].data = historicoInformesAnuales[anio].infullProc;
    if (tagEl) tagEl.textContent = `Final ${anio}`;
  }
  chartInfull.update();
}

function actualizarOntimeProceso() {
  const sel = document.getElementById('select-anio-ontime-proc');
  const anio = sel ? sel.value : '2026';
  const tagEl = document.getElementById('tag-ontime');
  const metasAnio = metasOntimeProcPorAnio[anio] || metasOntimeProc;
  chartOntime.data.datasets[0].data = metasAnio;

  if (anio === '2026') {
    const d = modoFiltro === 'mes' ? dataPorMes[currentSelectedMonth] : dataTrimestres[currentSelectedQuarter];
    const labelPeriodo = modoFiltro === 'mes' ? nombresMeses[currentSelectedMonth] : currentSelectedQuarter;
    chartOntime.data.datasets[1].data = d.ontimeProc;
    if (tagEl) tagEl.textContent = labelPeriodo;
  } else {
    chartOntime.data.datasets[1].data = historicoInformesAnuales[anio].ontimeProc;
    if (tagEl) tagEl.textContent = `Final ${anio}`;
  }
  chartOntime.update();
}

function actualizarHorasRegistradas() {
  const sel = document.getElementById('select-anio-horas-reg');
  const anio = sel ? sel.value : '2026';
  const tagEl = document.getElementById('tag-horas-reg');
  const mesCorte = getMesCorte();
  const canvas = document.getElementById('chartHorasRegistradas');
  if (!canvas) return;

  if (chartHorasReg) {
    chartHorasReg.destroy();
  }

  if (anio === '2026') {
    chartHorasReg = new Chart(canvas, {
      type: 'line',
      data: {
        labels: nombresMesesAbrev,
        datasets: [{
          label: '% Horas Registradas',
          data: historicoHorasReg.map((val, idx) => (idx <= mesCorte ? val : null)),
          borderColor: '#16a34a',
          backgroundColor: 'rgba(22, 163, 74, 0.10)',
          borderWidth: 2.5,
          fill: true,
          tension: 0.3,
          pointRadius: ctx => (ctx.dataIndex === currentSelectedMonth && ctx.raw !== null ? 7 : 4),
          pointBackgroundColor: ctx => (ctx.dataIndex === currentSelectedMonth ? '#fff' : '#16a34a')
        }]
      },
      options: {
        responsive: true,
        maintainAspectRatio: false,
        scales: {
          y: { min: 40, max: 130, ticks: { callback: v => v + '%' }, grid: { color: 'rgba(0,0,0,0.05)' } },
          x: { grid: { display: false } }
        }
      }
    });
    if (tagEl) tagEl.textContent = `Ene - ${nombresMesesAbrev[Math.min(mesCorte, 10)]} 2026`;
  } else {
    const valFinal = historicoInformesAnuales[anio].horasReg;
    chartHorasReg = new Chart(canvas, {
      type: 'bar',
      plugins: [pluginValoresEnBarras],
      data: {
        labels: [`Cierre Final ${anio}`],
        datasets: [{
          label: `% Horas Registradas (${anio})`,
          data: [valFinal],
          backgroundColor: 'rgba(22, 163, 74, 0.55)',
          borderColor: '#16a34a',
          borderWidth: 1.5,
          borderRadius: 6,
          barPercentage: 0.45
        }]
      },
      options: {
        responsive: true,
        maintainAspectRatio: false,
        layout: { padding: { top: 24 } },
        scales: {
          y: { min: 0, max: 100, ticks: { callback: v => v + '%' }, grid: { color: 'rgba(0,0,0,0.05)' } },
          x: { grid: { display: false } }
        },
        plugins: { legend: { display: false } }
      }
    });
    if (tagEl) tagEl.textContent = `Final ${anio}: ${valFinal}%`;
  }
}

function actualizarAreasClientes() {
  const sel = document.getElementById('select-anio-areas');
  const anio = sel ? sel.value : '2026';
  const tagEl = document.getElementById('tag-areas');

  if (anio === '2026') {
    const d = modoFiltro === 'mes' ? dataPorMes[currentSelectedMonth] : dataTrimestres[currentSelectedQuarter];
    const labelPeriodo = modoFiltro === 'mes' ? nombresMeses[currentSelectedMonth] : currentSelectedQuarter;
    chartAreas.data.labels = d.areasLabels;
    chartAreas.data.datasets[0].data = d.areasSolic;
    if (tagEl) tagEl.textContent = labelPeriodo;
  } else {
    chartAreas.data.labels = areasClientesAcumData.labels;
    chartAreas.data.datasets[0].data = historicoInformesAnuales[anio].areasSolic;
    if (tagEl) tagEl.textContent = `Final ${anio}`;
  }
  chartAreas.update();
}

function actualizarAreasClientesAcum() {
  const sel = document.getElementById('select-anio-areas-acum');
  const anio = sel ? sel.value : '2026';
  const tagEl = document.getElementById('tag-areas-acum');

  if (anio === '2026') {
    chartAreasAcum.data.labels = areasClientesAcumData.labels;
    chartAreasAcum.data.datasets[0].data = areasClientesAcumData.solic;
    if (tagEl) tagEl.textContent = 'Ene - Nov 2026';
  } else {
    chartAreasAcum.data.labels = areasClientesAcumData.labels;
    chartAreasAcum.data.datasets[0].data = historicoInformesAnuales[anio].areasSolic;
    if (tagEl) tagEl.textContent = `Final ${anio}`;
  }
  chartAreasAcum.update();
}

function actualizarTreemapSolic() {
  const sel = document.getElementById('select-anio-tm-solic');
  const anio = sel ? sel.value : '2026';
  const tagEl = document.getElementById('tag-treemap-solic');

  if (anio === '2026') {
    const d = modoFiltro === 'mes' ? dataPorMes[currentSelectedMonth] : dataTrimestres[currentSelectedQuarter];
    const labelPeriodo = modoFiltro === 'mes' ? nombresMeses[currentSelectedMonth] : currentSelectedQuarter;
    const factorSolic = d.solicIng > 0 ? (d.solicIng / 58) : 0;
    renderTreemap('treemap-solic-container', treemapSolicData, factorSolic);
    if (tagEl) tagEl.textContent = labelPeriodo;
  } else {
    renderTreemap('treemap-solic-container', historicoInformesAnuales[anio].topAreas, 1);
    if (tagEl) tagEl.textContent = `Final ${anio}`;
  }
}

function actualizarTreemapTareas() {
  const sel = document.getElementById('select-anio-tm-tareas');
  const anio = sel ? sel.value : '2026';
  const tagEl = document.getElementById('tag-treemap-tareas');

  if (anio === '2026') {
    const labelPeriodo = modoFiltro === 'mes' ? nombresMeses[currentSelectedMonth] : currentSelectedQuarter;
    let tareasItems = [];
    if (modoFiltro === 'mes') {
      tareasItems = treemapTareasPorMes[currentSelectedMonth] || [];
    } else {
      const mesesTrim = currentSelectedQuarter === 'Q1' ? [0,1,2] :
                        currentSelectedQuarter === 'Q2' ? [3,4,5] :
                        currentSelectedQuarter === 'Q3' ? [6,7,8] : [9,10,11];
      const mapaTareas = {};
      mesesTrim.forEach(idx => {
        (treemapTareasPorMes[idx] || []).forEach(it => {
          if (!mapaTareas[it.label]) mapaTareas[it.label] = { label: it.label, valor: 0, color: it.color };
          mapaTareas[it.label].valor += it.valor;
        });
      });
      tareasItems = Object.values(mapaTareas).sort((a, b) => b.valor - a.valor);
    }
    renderTreemap('treemap-tareas-container', tareasItems, 1);
    if (tagEl) tagEl.textContent = labelPeriodo;
  } else {
    renderTreemap('treemap-tareas-container', historicoInformesAnuales[anio].tiposTareas, 1);
    if (tagEl) tagEl.textContent = `Final ${anio}`;
  }
}

function actualizarTreemapTodasAreas() {
  const sel = document.getElementById('select-anio-tm-todas');
  const anio = sel ? sel.value : '2026';
  const tagEl = document.getElementById('tag-tm-todas');
  const titleEl = document.getElementById('title-tm-todas-areas');

  if (anio === '2026') {
    renderTreemap('treemap-todas-areas-acum', treemapTodasAreasAcum, 1);
    if (tagEl) tagEl.textContent = 'Ene - Nov 2026';
    if (titleEl) titleEl.textContent = 'Solicitudes por Área — Acumulado Todas las Áreas (778 Total)';
  } else {
    const h = historicoInformesAnuales[anio];
    renderTreemap('treemap-todas-areas-acum', h.todasAreas, 1);
    if (tagEl) tagEl.textContent = `Final ${anio}`;
    if (titleEl) titleEl.textContent = `Solicitudes por Área — Acumulado Todas las Áreas (${h.totalSolicAreas} Total)`;
  }
}

function actualizarDashboard() {
  const mesCorte = getMesCorte();
  let d, labelPeriodo;

  if (modoFiltro === 'mes') {
    d = dataPorMes[currentSelectedMonth];
    labelPeriodo = nombresMeses[currentSelectedMonth];
  } else {
    d = dataTrimestres[currentSelectedQuarter];
    labelPeriodo = currentSelectedQuarter === 'Q1' ? 'Q1 (Ene - Mar)' :
                   currentSelectedQuarter === 'Q2' ? 'Q2 (Abr - Jun)' :
                   currentSelectedQuarter === 'Q3' ? 'Q3 (Jul - Sep)' : 'Q4 (Oct - Dic)';
  }

  const rangoTexto = `Ene - ${nombresMesesAbrev[Math.min(mesCorte, 10)]} 2026`;

  document.getElementById('subtitulo-periodo').textContent = `Área de Legislación Alimentaria — Período: ${labelPeriodo} 2026`;
  document.getElementById('label-status').textContent = `Datos de ${labelPeriodo}`;

  // Acumulados Ene -> mesCorte
  let acumSolicIng = 0, acumSolicSol = 0, acumSolicSla = 0;
  let acumTareasIng = 0, acumTareasFin = 0, acumTareasOn = 0;
  for (let i = 0; i <= mesCorte; i++) {
    acumSolicIng += dataPorMes[i].solicIng;
    acumSolicSol += dataPorMes[i].solicSol;
    acumSolicSla += dataPorMes[i].solicSla;
    acumTareasIng += dataPorMes[i].tareasIng;
    acumTareasFin += dataPorMes[i].tareasFin;
    acumTareasOn += dataPorMes[i].tareasOntime;
  }

  // 1. KPIs Principales
  document.getElementById('kpi-solic').textContent = d.solicIng;
  document.getElementById('kpi-solic-sub').textContent = `${d.solicSol} Solucionadas (${d.solicSla} en SLA)`;

  document.getElementById('kpi-tareas').textContent = d.tareasIng;
  document.getElementById('kpi-tareas-sub').textContent = `${d.tareasFin} Finalizadas (${d.tareasOntime} a tiempo)`;

  actualizarKPISolicAcum();
  actualizarKPITareasAcum();

  const totalSncVencAcum = (d.sncVenc || 0) + (d.sncFinVenc || 0);
  const pctSncVenc = acumSolicIng > 0 ? ((totalSncVencAcum / acumSolicIng) * 100).toFixed(1) : '0.0';
  document.getElementById('kpi-snc').innerHTML = `${totalSncVencAcum} <span class="kpi-pct">(${pctSncVenc}%)</span>`;
  document.getElementById('kpi-snc-sub').textContent = `${d.sncVenc} abiertas + ${d.sncFinVenc} resueltas fuera de SLA (sobre ${acumSolicIng})`;

  document.getElementById('kpi-abiertas').textContent = d.sncTotal;
  document.getElementById('kpi-abiertas-sub').textContent = `Vencidas: ${d.sncVenc} | En término: ${d.sncNoVenc}`;

  actualizarKPIReclamos();
  actualizarKPIFelicitaciones();
  actualizarKPISncAnio();

  // 2. 4 Evolutivos
  actualizarEvolutivoProceso('difusion', chartEvolDifusion, 'select-anio-difusion', 'tag-difusion', 'note-difusion', true);
  actualizarEvolutivoProceso('asesoramiento', chartEvolAsesoramiento, 'select-anio-asesoramiento', 'tag-asesoramiento', 'note-asesoramiento', true);
  actualizarEvolutivoProceso('advocacy', chartEvolAdvocacy, 'select-anio-advocacy', 'tag-advocacy', 'note-advocacy', false);
  actualizarEvolutivoProceso('proyectos', chartEvolProyectos, 'select-anio-proyectos', 'tag-proyectos', 'note-proyectos', false);

  // 3. SNC Período y Acumulado
  document.getElementById('tag-snc-mes').textContent = labelPeriodo;
  document.getElementById('tag-snc-acum').textContent = rangoTexto;
  chartSNCMes.data.datasets[0].data = [d.sncMesTotal, d.sncMesNoVenc, d.sncMesVenc];
  chartSNCMes.update();
  chartSNCAcum.data.datasets[0].data = [d.sncTotal, d.sncNoVenc, d.sncVenc];
  chartSNCAcum.update();

  // 4. Tiempos Asesoramiento
  actualizarTiempoAses();
  document.getElementById('tag-tiempo-ases-acum').textContent = rangoTexto;
  chartTiempoAsesAcum.data.datasets[0].data = evol2026.tiempoAsesAcum.map((v, i) => (i <= mesCorte ? v : null));
  chartTiempoAsesAcum.update();

  // 5. Mapa
  actualizarCapaMapa();

  // 6. Gráficos Secundarios (cada uno respeta su filtro de año)
  actualizarInfullProceso();
  actualizarOntimeProceso();
  actualizarHorasProceso();
  actualizarHorasRegistradas();
  actualizarAreasClientes();
  actualizarAreasClientesAcum();
  actualizarTreemapSolic();
  actualizarTreemapTareas();
  actualizarTreemapTodasAreas();
}

// =========================================================================
// EVENTOS DOM
// =========================================================================
document.addEventListener('DOMContentLoaded', () => {
  initCharts();
  initMapa();

  // Pestañas
  document.querySelectorAll('.tab-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      document.querySelectorAll('.tab-btn').forEach(b => b.classList.remove('active'));
      document.querySelectorAll('.tab-panel').forEach(p => p.classList.remove('active'));
      btn.classList.add('active');
      document.getElementById(btn.dataset.tab).classList.add('active');
      if (btn.dataset.tab === 'tab-principales' && mapaMundial) {
        setTimeout(() => mapaMundial.invalidateSize(), 150);
      }
      actualizarBotonVolverKpis();
    });
  });

  // Filtros Mes / Trimestre
  const btnModoMes = document.getElementById('btn-modo-mes');
  const btnModoTrimestre = document.getElementById('btn-modo-trimestre');
  const wrapperMes = document.getElementById('wrapper-select-mes');
  const wrapperTrimestre = document.getElementById('wrapper-select-trimestre');

  btnModoMes.addEventListener('click', () => {
    modoFiltro = 'mes';
    btnModoMes.classList.add('active');
    btnModoTrimestre.classList.remove('active');
    wrapperMes.classList.remove('hidden');
    wrapperTrimestre.classList.add('hidden');
    actualizarDashboard();
  });

  btnModoTrimestre.addEventListener('click', () => {
    modoFiltro = 'trimestre';
    btnModoTrimestre.classList.add('active');
    btnModoMes.classList.remove('active');
    wrapperTrimestre.classList.remove('hidden');
    wrapperMes.classList.add('hidden');
    actualizarDashboard();
  });

  document.getElementById('select-mes').addEventListener('change', e => {
    currentSelectedMonth = parseInt(e.target.value, 10);
    actualizarDashboard();
  });

  document.getElementById('select-trimestre').addEventListener('change', e => {
    currentSelectedQuarter = e.target.value;
    actualizarDashboard();
  });

  // Filtros de año independientes
  document.getElementById('select-anio-reclamos').addEventListener('change', actualizarKPIReclamos);
  document.getElementById('select-anio-felicitaciones').addEventListener('change', actualizarKPIFelicitaciones);
  const selSncAnio = document.getElementById('select-anio-snc-anio');
  if (selSncAnio) selSncAnio.addEventListener('change', actualizarKPISncAnio);
  document.getElementById('select-anio-tiempo').addEventListener('change', actualizarTiempoAses);

  document.getElementById('select-anio-difusion').addEventListener('change', () =>
    actualizarEvolutivoProceso('difusion', chartEvolDifusion, 'select-anio-difusion', 'tag-difusion', 'note-difusion', true));
  document.getElementById('select-anio-asesoramiento').addEventListener('change', () =>
    actualizarEvolutivoProceso('asesoramiento', chartEvolAsesoramiento, 'select-anio-asesoramiento', 'tag-asesoramiento', 'note-asesoramiento', true));
  document.getElementById('select-anio-advocacy').addEventListener('change', () =>
    actualizarEvolutivoProceso('advocacy', chartEvolAdvocacy, 'select-anio-advocacy', 'tag-advocacy', 'note-advocacy', false));
  document.getElementById('select-anio-proyectos').addEventListener('change', () =>
    actualizarEvolutivoProceso('proyectos', chartEvolProyectos, 'select-anio-proyectos', 'tag-proyectos', 'note-proyectos', false));

  // Filtro de año del Mapa
  const selAnioMapa = document.getElementById('select-anio-mapa');
  if (selAnioMapa) {
    selAnioMapa.addEventListener('change', actualizarCapaMapa);
  }

  // Toggle Mapa Período / Acumulado
  const btnMapaPer = document.getElementById('btn-mapa-periodo');
  const btnMapaAcum = document.getElementById('btn-mapa-acumulado');
  btnMapaPer.addEventListener('click', () => {
    modoMapa = 'periodo';
    btnMapaPer.classList.add('active');
    btnMapaAcum.classList.remove('active');
    actualizarCapaMapa();
  });
  btnMapaAcum.addEventListener('click', () => {
    modoMapa = 'acumulado';
    btnMapaAcum.classList.add('active');
    btnMapaPer.classList.remove('active');
    actualizarCapaMapa();
  });

  const selHorasProc = document.getElementById('select-anio-horas-proc');
  if (selHorasProc) selHorasProc.addEventListener('change', actualizarHorasProceso);

  const nuevosSelectores = [
    ['select-anio-solic-acum', actualizarKPISolicAcum],
    ['select-anio-tareas-acum', actualizarKPITareasAcum],
    ['select-anio-infull-proc', actualizarInfullProceso],
    ['select-anio-ontime-proc', actualizarOntimeProceso],
    ['select-anio-horas-reg', actualizarHorasRegistradas],
    ['select-anio-areas', actualizarAreasClientes],
    ['select-anio-areas-acum', actualizarAreasClientesAcum],
    ['select-anio-tm-solic', actualizarTreemapSolic],
    ['select-anio-tm-tareas', actualizarTreemapTareas],
    ['select-anio-tm-todas', actualizarTreemapTodasAreas]
  ];
  nuevosSelectores.forEach(([id, fn]) => {
    const el = document.getElementById(id);
    if (el) el.addEventListener('change', fn);
  });

  const btnVolverKpis = document.getElementById('btn-volver-kpis');
  if (btnVolverKpis) {
    btnVolverKpis.addEventListener('click', () => {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    });
  }

  window.addEventListener('scroll', actualizarBotonVolverKpis, { passive: true });
  window.addEventListener('resize', actualizarBotonVolverKpis);
  actualizarBotonVolverKpis();
  renderTreemap('treemap-todas-areas-acum', treemapTodasAreasAcum, 1);
  actualizarDashboard();
});
