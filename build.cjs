const fs = require('fs');
const read = (file, format = 'utf8') =>
  fs.readFileSync(__dirname + '/src/' + file, format);

const css = read('base.css')
  .replace('COAST_IMAGE', read('coast.webp', 'base64'))
  .replace('KIT_IMAGE', read('kit.webp', 'base64'));

const html = read('template.html')
  .replace('/*STYLE*/', () => css)
  .replace('//COURSE', () => read('course.js'))
  .replace('//LABS', () => read('labs.js'))
  .replace('//APP', () => read('app.js'));

// Check the combined JavaScript before replacing the standalone page.
new Function(html.split('<script>')[1].split('</script>')[0]);
fs.writeFileSync(__dirname + '/index.html', html);
