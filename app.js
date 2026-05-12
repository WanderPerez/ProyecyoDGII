/* ============================================
   🚀 LÓGICA PRINCIPAL DE LA APLICACIÓN
   ============================================ */

/* ============================================
   FUNCIÓN: CARGAR DATOS DGII
   ============================================ */
function cargarDatosDGII() {
    // Mostrar indicador de carga
    document.getElementById('loading').classList.add('active');
    
    // Simular conexión a API (en producción sería un fetch real)
    setTimeout(() => {
        
        // Obtener valores del formulario
        const dataset = document.getElementById('dataset').value;
        const chartType = document.getElementById('chartType').value;
        const periodo = document.getElementById('periodo').value;
        const impuesto = document.getElementById('impuesto').value;
        
        // Obtener data de la base de datos
        const data = dgiiDatabase[dataset];
        
        if (!data) {
            alert('Error: Dataset no encontrado');
            document.getElementById('loading').classList.remove('active');
            return;
        }
        
        // Procesar datos según filtros
        let chartData, chartLabels, chartColor;
        
        if (data.impuestos && impuesto !== 'todos') {
            // Filtrar por impuesto específico
            chartData = data.impuestos[impuesto] || data.total;
            chartLabels = data.labels;
            chartColor = data.color;
        } else if (data.categorias || data.niveles) {
            // Usar totales para datasets con categorías
            chartData = data.total;
            chartLabels = data.labels;
            chartColor = data.color;
        } else {
            // Dataset simple con data directa
            chartData = data.data || data.total;
            chartLabels = data.labels;
            chartColor = data.color;
        }
        
        // Aplicar filtro de período (ej: mensual = últimos 12)
        if (periodo === 'mensual' && chartLabels.length > 12) {
            chartLabels = chartLabels.slice(-12);
            chartData = chartData.slice(-12);
        }
        
        // Renderizar gráficos
        renderMainChart(chartType, chartLabels, chartData, data.nombre, chartColor, data.unit);
        renderSecondaryChart(dataset, data);
        
        // Actualizar KPIs
        updateKPIs(dataset, data);
        
        // Actualizar vista previa de datos
        mostrarDataPreview(dataset, data, impuesto);
        
        // Ocultar indicador de carga
        document.getElementById('loading').classList.remove('active');
        
        // Feedback visual en el botón
        const btn = document.querySelector('.btn-primary');
        const originalText = btn.innerHTML;
        btn.innerHTML = '<i class="fas fa-check"></i> Datos Cargados';
        setTimeout(() => {
            btn.innerHTML = '<i class="fas fa-sync-alt"></i> Cargar Datos DGII';
        }, 2000);
        
    }, 1200); // Simular delay de red de 1.2 segundos
}

/* ============================================
   FUNCIÓN: ACTUALIZAR KPIS
   ============================================ */
function updateKPIs(dataset, data) {
    // Obtener el último valor disponible
    const total = data.total ? data.total[data.total.length - 1] : 
                 (data.data ? data.data[data.data.length - 1] : 0);
    
    if (dataset === 'recaudacion') {
        document.getElementById('kpi-total').innerText = `RD$ ${(total/1000).toFixed(1)}M`;
        document.getElementById('kpi-itbis').innerText = `RD$ ${(data.impuestos.itbis[data.impuestos.itbis.length-1]/1000).toFixed(1)}M`;
        document.getElementById('kpi-isr').innerText = `RD$ ${(data.impuestos.isr[data.impuestos.isr.length-1]/1000).toFixed(1)}M`;
        document.getElementById('kpi-contribuyentes').innerText = '1.2M';
    } 
    else if (dataset === 'vehicular') {
        document.getElementById('kpi-total').innerText = total.toLocaleString();
        document.getElementById('kpi-contribuyentes').innerText = '850K';
        document.getElementById('kpi-itbis').innerText = 'RD$ 45.2M';
        document.getElementById('kpi-isr').innerText = 'RD$ 12.8M';
    } 
    else {
        document.getElementById('kpi-total').innerText = `RD$ ${(total/1000).toFixed(1)}M`;
    }
}

/* ============================================
   FUNCIÓN: MOSTRAR VISTA PREVIA DE DATA
   ============================================ */
function mostrarDataPreview(dataset, data, impuesto) {
    let preview = `📋 ${data.nombre}\n`;
    preview += `📝 ${data.descripcion}\n\n`;
    
    if (data.impuestos && impuesto !== 'todos') {
        preview += `📊 ${impuesto.toUpperCase()} (últimos 3 períodos):\n`;
        const values = data.impuestos[impuesto];
        const labels = data.labels.slice(-3);
        labels.forEach((label, i) => {
            const idx = values.length - 3 + i;
            preview += `   ${label}: RD$ ${values[idx].toLocaleString()} M\n`;
        });
    } 
    else if (data.total) {
        preview += `📈 Total (últimos 3 períodos):\n`;
        const labels = data.labels.slice(-3);
        const values = data.total.slice(-3);
        labels.forEach((label, i) => {
            preview += `   ${label}: ${data.unit.includes('RD$') ? 'RD$ ' : ''}${values[i].toLocaleString()} ${data.unit}\n`;
        });
    }
    
    document.getElementById('dataPreview').innerHTML = `<pre>${preview}</pre>`;
}

/* ============================================
   FUNCIÓN: EXPORTAR DATOS A CSV
   ============================================ */
function exportarCSV() {
    const dataset = document.getElementById('dataset').value;
    const data = dgiiDatabase[dataset];
    
    // Construir contenido CSV
    let csv = `Dataset DGII: ${data.nombre}\n`;
    csv += `Descripción: ${data.descripcion}\n`;
    csv += `Fecha de exportación: ${new Date().toLocaleDateString('es-DO')}\n\n`;
    
    if (data.total) {
        csv += "Período,Total\n";
        data.labels.forEach((label, i) => {
            csv += `${label},${data.total[i]}\n`;
        });
    } 
    else if (data.data) {
        csv += "Mes,Valor\n";
        data.labels.forEach((label, i) => {
            csv += `${label},${data.data[i]}\n`;
        });
    }
    
    // Crear y descargar archivo
    const blob = new Blob(['\uFEFF' + csv], { type: 'text/csv;charset=utf-8;' });
    const link = document.createElement('a');
    link.href = URL.createObjectURL(blob);
    link.download = `dgii_${dataset}_${new Date().toISOString().slice(0,10)}.csv`;
    link.click();
    
    alert(`✅ Datos exportados: dgii_${dataset}.csv\n\n📁 Formato compatible con datos.gob.do`);
}

/* ============================================
   FUNCIÓN: ACTUALIZAR VISTA PREVIA AL CAMBIAR DATASET
   ============================================ */
function actualizarVistaPrevia() {
    const dataset = document.getElementById('dataset').value;
    const data = dgiiDatabase[dataset];
    document.getElementById('dataPreview').innerHTML = 
        `<pre>📋 ${data.nombre}\n📝 ${data.descripcion}\n\n⚡ Seleccione "Cargar Datos DGII" para visualizar</pre>`;
}

/* ============================================
   INICIALIZAR AL CARGAR LA PÁGINA
   ============================================ */
window.addEventListener('DOMContentLoaded', () => {
    // Cargar datos por defecto
    cargarDatosDGII();
    
    // Actualizar vista previa inicial
    actualizarVistaPrevia();
    
    // Agregar listener para cambio de dataset
    document.getElementById('dataset').addEventListener('change', actualizarVistaPrevia);
});