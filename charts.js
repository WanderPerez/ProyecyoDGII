/* ============================================
   📊 CONFIGURACIÓN DE GRÁFICOS CON CHART.JS
   ============================================ */

let mainChart = null;
let secondaryChart = null;

/* ============================================
   RENDERIZAR GRÁFICO PRINCIPAL
   ============================================ */
function renderMainChart(type, labels, data, title, color, unit) {
    const ctx = document.getElementById('mainChart').getContext('2d');
    
    // Destruir gráfico anterior si existe
    if (mainChart) {
        mainChart.destroy();
    }
    
    // Configurar dataset según tipo de gráfico
    const datasets = [{
        label: title,
        data: data,
        borderColor: color,
        backgroundColor: type === 'bar' ? color + '80' : color + '40',
        borderWidth: type === 'line' ? 3 : 2,
        fill: type === 'line' || type === 'radar',
        tension: 0.4,
        pointRadius: type === 'line' ? 4 : 0
    }];
    
    // Configurar opciones del gráfico
    const options = {
        responsive: true,
        maintainAspectRatio: false,
        plugins: {
            legend: { 
                display: type !== 'bar' && type !== 'line',
                position: 'top'
            },
            tooltip: {
                callbacks: {
                    label: function(context) {
                        const value = context.raw;
                        if (unit.includes('RD$')) {
                            return `RD$ ${value.toLocaleString()} ${unit.replace('millones RD$', 'M')}`;
                        }
                        return `${value.toLocaleString()} ${unit}`;
                    }
                }
            }
        },
        scales: {
            y: {
                beginAtZero: true,
                ticks: {
                    callback: function(value) {
                        if (unit.includes('RD$')) {
                            return `RD$ ${value/1000}K`;
                        }
                        return value.toLocaleString();
                    }
                }
            }
        }
    };
    
    // Crear nuevo gráfico
    mainChart = new Chart(ctx, {
        type: type,
        data: {
            labels: labels,
            datasets: datasets
        },
        options: options
    });
    
    // Actualizar título del gráfico
    document.getElementById('chartTitle').innerText = title;
}

/* ============================================
   RENDERIZAR GRÁFICO SECUNDARIO (DISTRIBUTIÓN)
   ============================================ */
function renderSecondaryChart(datasetKey, data) {
    const ctx = document.getElementById('secondaryChart').getContext('2d');
    
    // Destruir gráfico anterior si existe
    if (secondaryChart) {
        secondaryChart.destroy();
    }
    
    let labels, values, colors;
    
    // Determinar datos según el dataset
    if (data.impuestos) {
        // Distribución por impuesto (Recaudación)
        labels = ['ITBIS', 'ISR', 'Selectivo', 'Marcete', 'Otros'];
        const lastYear = Object.keys(data.impuestos).map(key => 
            data.impuestos[key][data.impuestos[key].length - 1]
        );
        values = lastYear;
        colors = ['#00a8e8', '#d4af37', '#28a745', '#6f42c1', '#dc3545'];
    } 
    else if (data.categorias) {
        // Distribución vehicular
        labels = ['Motos', 'Carros', 'Camionetas', 'Autobuses', 'Carga'];
        const lastYear = Object.keys(data.categorias).map(key => 
            data.categorias[key][data.categorias[key].length - 1]
        );
        values = lastYear;
        colors = ['#00a8e8', '#28a745', '#ffc107', '#6f42c1', '#dc3545'];
    }
    else if (data.niveles) {
        // Gastos educativos por nivel
        labels = ['Primaria', 'Secundaria', 'Universitario', 'Postgrado'];
        const lastYear = Object.keys(data.niveles).map(key => 
            data.niveles[key][data.niveles[key].length - 1]
        );
        values = lastYear;
        colors = ['#00a8e8', '#28a745', '#ffc107', '#6f42c1'];
    }
    else {
        // Default: últimos 6 períodos
        labels = data.labels.slice(-6);
        values = data.data ? data.data.slice(-6) : data.total.slice(-6);
        colors = Array(6).fill(data.color);
    }
    
    // Crear gráfico de dona
    secondaryChart = new Chart(ctx, {
        type: 'doughnut',
        data: {
            labels: labels,
            datasets: [{
                data: values,
                backgroundColor: colors,
                borderWidth: 2,
                borderColor: '#fff'
            }]
        },
        options: {
            responsive: true,
            maintainAspectRatio: false,
            plugins: {
                legend: { 
                    position: 'right',
                    labels: { boxWidth: 15 }
                },
                tooltip: {
                    callbacks: {
                        label: function(context) {
                            const value = context.raw;
                            const total = context.dataset.data.reduce((a, b) => a + b, 0);
                            const percent = ((value / total) * 100).toFixed(1);
                            return `${context.label}: ${value.toLocaleString()} (${percent}%)`;
                        }
                    }
                }
            }
        }
    });
}

/* ============================================
   LIMPIAR GRÁFICOS
   ============================================ */
function destroyCharts() {
    if (mainChart) {
        mainChart.destroy();
        mainChart = null;
    }
    if (secondaryChart) {
        secondaryChart.destroy();
        secondaryChart = null;
    }
}