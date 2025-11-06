import { readFileSync, writeFileSync, readdirSync } from 'fs';
import { join } from 'path';

const distDir = './dist';

// Получаем все HTML файлы в dist
function getHtmlFiles(dir) {
  const files = readdirSync(dir, { withFileTypes: true });
  let htmlFiles = [];
  
  for (const file of files) {
    if (file.isDirectory()) {
      // Пропускаем служебные папки
      if (!file.name.startsWith('_') && file.name !== 'assets') {
        htmlFiles = htmlFiles.concat(getHtmlFiles(join(dir, file.name)));
      }
    } else if (file.name.endsWith('.html')) {
      htmlFiles.push(join(dir, file.name));
    }
  }
  
  return htmlFiles;
}

// Заменяем абсолютные пути на относительные
function fixPaths() {
  const htmlFiles = getHtmlFiles(distDir);
  
  console.log(`Найдено ${htmlFiles.length} HTML файлов для обработки...`);
  
  for (const file of htmlFiles) {
    let content = readFileSync(file, 'utf-8');
    
    // Заменяем /_astro/ на ./_astro/
    content = content.replace(/href="\/_astro\//g, 'href="./_astro/');
    content = content.replace(/src="\/_astro\//g, 'src="./_astro/');
    
    // Заменяем /_assets/ на ./_assets/ (если остались)
    content = content.replace(/href="\/_assets\//g, 'href="./_assets/');
    content = content.replace(/src="\/_assets\//g, 'src="./_assets/');
    
    writeFileSync(file, content, 'utf-8');
    console.log(`✓ Обработан: ${file}`);
  }
  
  console.log('\n✅ Все пути успешно исправлены!');
}

fixPaths();


