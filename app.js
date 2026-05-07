const http = require('http');
const port = process.env.PORT || 3000;

const server = http.createServer((req, res) => {
  res.statusCode = 200;
  res.setHeader('Content-Type', 'text/html; charset=utf-8');
  res.end('<h1>Jose Daniel y Pablo. Universidad Rafael Landívar, versión 1</h1><p>Prueba de CodePipeline</p>');
});

server.listen(port, () => {
  console.log(`Servidor corriendo en el puerto ${port}`);
});