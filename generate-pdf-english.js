// generate-pdf.js
const puppeteer = require('puppeteer');
const express = require('express');
const path = require('path');

// ... (El servidor Express se queda igual) ...
const app = express();
const port = 3000;
app.use(express.static(__dirname));

async function generatePDF() {
  let server;
  let browser;
  
  try {
    server = app.listen(port, () => {
      console.log(`🌐 Servidor Express iniciado en http://localhost:${port}`);
    });

    console.log('🚀 Lanzando el navegador headless...');
    browser = await puppeteer.launch({ 
      headless: 'new',
      args: ['--no-sandbox', '--disable-setuid-sandbox']
    });
    
    const page = await browser.newPage();

    const cvUrl = `http://localhost:${port}/index_english_version.html`;

    console.log(`📄 Navegando a: ${cvUrl}`);
    
    await page.goto(cvUrl, { 
      waitUntil: 'networkidle0',
      timeout: 60000
    });

    console.log('✅ Página cargada. Obteniendo dimensiones del contenido...');

    // --- LA MAGIA ESTÁ AQUÍ ---
    // Primero eliminamos cualquier espacio en blanco adicional
    await page.evaluate(() => {
      // Eliminar cualquier padding o margin en el body
      document.body.style.margin = '0';
      document.body.style.padding = '0';
      document.body.style.overflow = 'hidden'; // Evita scrollbars
      
      // Encuentra el contenedor principal
      const mainContainer = document.querySelector('.flex.flex-col.md\\:flex-row');
      if (mainContainer) {
        // Asegurarse de que no haya márgenes o padding adicionales
        mainContainer.style.margin = '0';
        mainContainer.style.padding = '0';
        // Altura automática basada en contenido
        mainContainer.style.height = 'auto';
        mainContainer.style.minHeight = 'unset';
      }
      
      // Elimina cualquier elemento vacío al final que pueda estar causando espacio
      const allElements = Array.from(document.querySelectorAll('*'));
      allElements.forEach(el => {
        if (el.children.length === 0 && el.textContent.trim() === '' && 
            !['img', 'br', 'hr'].includes(el.tagName.toLowerCase())) {
          if (el.style.height || el.style.marginBottom || el.style.paddingBottom) {
            el.style.height = 'auto';
            el.style.margin = '0';
            el.style.padding = '0';
          }
        }
      });
    });
    
    // FORZAMOS UNA ALTURA EXACTA - NO MÁS DE 2000PX
    const ALTURA_MAXIMA = 1754; // Altura máxima forzada
    
    console.log(`📐 Forzando altura máxima a ${ALTURA_MAXIMA}px para el PDF...`);
    
    // Generar el PDF con altura forzada
    await page.pdf({
      path: 'Erick_Lomelin_Resume.pdf',
      height: `${ALTURA_MAXIMA}px`, // Altura forzada a exactamente 2000px
      width: '990px', // Un ancho cómodo para una buena resolución.
      printBackground: true,
      margin: {
        top: '0px',
        right: '0px',
        bottom: '0px',
        left: '0px'
      }
    });

    console.log('✅ ¡PDF generado con éxito!');
    
  } catch (error) {
    console.error('❌ Error al generar el PDF:', error);
  } finally {
    if (browser) await browser.close();
    if (server) server.close();
    
    console.log('🏁 Proceso finalizado.');
  }
}

generatePDF();