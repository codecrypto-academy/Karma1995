#!/bin/bash

# Script para ejecutar benchmarks con diferentes tamaños de datos
# Uso: ./benchmark.sh

echo "🚀 Iniciando benchmarks del generador CSV..."
echo "=========================================="

# Función para ejecutar benchmark
run_benchmark() {
    local records=$1
    local label=$2
    
    echo ""
    echo "📊 Benchmark: $label ($records registros)"
    echo "----------------------------------------"
    
    # Limpiar archivos anteriores
    rm -rf data/
    
    # Medir tiempo de inicio
    start_time=$(date +%s.%N)
    
    # Ejecutar programa
    npm run dev -- $records
    
    # Medir tiempo final
    end_time=$(date +%s.%N)
    
    # Calcular duración
    duration=$(echo "$end_time - $start_time" | bc)
    
    # Mostrar estadísticas
    if [ -f "data/sales_data.csv" ] && [ -f "data/monthly_stats.csv" ]; then
        sales_size=$(du -h data/sales_data.csv | cut -f1)
        stats_size=$(du -h data/monthly_stats.csv | cut -f1)
        
        echo "✅ Completado en $duration segundos"
        echo "📄 Tamaño del archivo de ventas: $sales_size"
        echo "📄 Tamaño del archivo de estadísticas: $stats_size"
    else
        echo "❌ Error: No se generaron los archivos"
    fi
}

# Benchmarks con diferentes tamaños
run_benchmark 10000 "Prueba pequeña"
run_benchmark 100000 "Prueba mediana"
run_benchmark 500000 "Prueba grande"

echo ""
echo "¿Deseas ejecutar el benchmark completo con 1,000,000 registros? (y/N)"
read -r response

if [[ "$response" =~ ^[Yy]$ ]]; then
    run_benchmark 1000000 "Prueba millón de registros"
fi

echo ""
echo "🎉 Benchmarks completados"
echo "Los archivos se encuentran en la carpeta 'data/'"
