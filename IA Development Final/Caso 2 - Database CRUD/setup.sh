#!/bin/bash

echo "🚀 Configurando aplicación MySQL CRUD..."

# Verificar que Docker esté corriendo
if ! docker info > /dev/null 2>&1; then
    echo "❌ Docker no está corriendo. Por favor inicia Docker Desktop."
    echo "   Después ejecuta este script nuevamente."
    exit 1
fi

echo "✅ Docker está corriendo"

# Levantar MySQL
echo "🐳 Levantando MySQL con Docker..."
docker compose up -d

# Esperar a que MySQL esté listo
echo "⏳ Esperando a que MySQL esté listo..."
until docker compose exec mysql mysqladmin ping -h"localhost" --silent; do
    echo "   MySQL no está listo aún, esperando..."
    sleep 2
done

echo "✅ MySQL está listo"

# Mostrar información de conexión
echo ""
echo "📋 Información de conexión:"
echo "   Host: localhost"
echo "   Puerto: 3306"
echo "   Base de datos: ia"
echo "   Usuario: appuser"
echo "   Contraseña: apppassword"
echo ""

# Ejecutar la aplicación
echo "🎯 Ejecutando la aplicación..."
npm run dev

echo ""
echo "🎉 ¡Aplicación completada!"
echo ""
echo "Comandos útiles:"
echo "  npm run dev          - Ejecutar en modo desarrollo"
echo "  npm test             - Ejecutar tests"
echo "  npm run docker:down  - Detener MySQL"
echo "  npm run docker:logs  - Ver logs de MySQL"
