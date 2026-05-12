/* ============================================
   🗄️ BASE DE DATOS DGII SIMULADA
   ============================================
   Estructura basada en datos reales de datos.gob.do
   En producción, esto vendría de un fetch() a la API
   ============================================ */

const dgiiDatabase = {
    
    // DATASET 1: RECAUDACIÓN EFECTIVA
    recaudacion: {
        nombre: "Recaudación Efectiva DGII",
        descripcion: "Estadísticas trimestrales de recaudación tributaria 2017-2026",
        labels: ['2019', '2020', '2021', '2022', '2023', '2024'],
        impuestos: {
            itbis: [85000, 78000, 92000, 105000, 118000, 132000],
            isr: [42000, 38000, 45000, 51000, 58000, 64000],
            selectivo: [15000, 12000, 14000, 16000, 18000, 20000],
            marcete: [8000, 7500, 8200, 9000, 9800, 10500],
            otros: [5000, 4500, 5200, 6000, 6800, 7500]
        },
        total: [155000, 140000, 164400, 187000, 210600, 234000],
        color: '#00a8e8',
        unit: 'millones RD$'
    },
    
    // DATASET 2: PARQUE VEHICULAR
    vehicular: {
        nombre: "Parque Vehicular Registrado",
        descripcion: "Vehículos inscritos por año en la DGII",
        labels: ['2019', '2020', '2021', '2022', '2023', '2024'],
        categorias: {
            motos: [450000, 420000, 480000, 520000, 565000, 610000],
            carros: [1200000, 1150000, 1280000, 1380000, 1485000, 1590000],
            camionetas: [180000, 175000, 195000, 210000, 228000, 245000],
            autobuses: [25000, 23000, 26000, 28000, 30500, 33000],
            carga: [95000, 92000, 102000, 110000, 118500, 127000]
        },
        total: [1950000, 1860000, 2083000, 2248000, 2427000, 2605000],
        color: '#28a745',
        unit: 'unidades'
    },
    
    // DATASET 3: RETENCIONES ISR SALARIOS
    'isr-salarios': {
        nombre: "Retenciones ISR sobre Salarios",
        descripcion: "Retenciones mensuales del impuesto sobre la renta",
        labels: ['Ene', 'Feb', 'Mar', 'Abr', 'May', 'Jun', 'Jul', 'Ago', 'Sep', 'Oct', 'Nov', 'Dic'],
        data: [3200, 3150, 3400, 3550, 3680, 3820, 3750, 3900, 4050, 4180, 4320, 4450],
        color: '#d4af37',
        unit: 'millones RD$'
    },
    
    // DATASET 4: GASTOS EDUCATIVOS
    'gastos-educativos': {
        nombre: "Gastos Educativos Reportados",
        descripcion: "Erogaciones deducibles por educación",
        labels: ['2019', '2020', '2021', '2022', '2023'],
        niveles: {
            primaria: [12000, 11500, 13200, 14800, 16500],
            secundaria: [18000, 17200, 19500, 21800, 24200],
            universitario: [35000, 33500, 38000, 42500, 47000],
            postgrado: [8500, 8100, 9200, 10300, 11500]
        },
        total: [73500, 70300, 79900, 89400, 99200],
        color: '#6f42c1',
        unit: 'millones RD$'
    }
};

/* ============================================
   FUNCIONES DE ACCESO A DATOS
   ============================================ */

// Obtener un dataset específico
function getDataset(datasetKey) {
    return dgiiDatabase[datasetKey] || null;
}

// Obtener todos los nombres de datasets disponibles
function getAvailableDatasets() {
    return Object.keys(dgiiDatabase);
}

// Exportar función para uso externo
if (typeof module !== 'undefined' && module.exports) {
    module.exports = { dgiiDatabase, getDataset, getAvailableDatasets };
}