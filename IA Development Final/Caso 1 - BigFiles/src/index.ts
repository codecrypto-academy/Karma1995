#!/usr/bin/env node

import { CSVProcessorApp } from './csvProcessor';

async function main() {
  const app = new CSVProcessorApp();
  
  // Obtener argumentos de línea de comandos
  const args = process.argv.slice(2);
  const recordCount = args.length > 0 ? parseInt(args[0]) : 1000000;
  
  if (isNaN(recordCount) || recordCount <= 0) {
    console.error('❌ Error: El número de registros debe ser un entero positivo');
    process.exit(1);
  }

  try {
    await app.run(recordCount);
    console.log('\n🎉 Programa ejecutado exitosamente');
  } catch (error) {
    console.error('💥 Error fatal:', error);
    process.exit(1);
  }
}

// Ejecutar solo si es el archivo principal
if (require.main === module) {
  main().catch(console.error);
}

export { CSVProcessorApp };
