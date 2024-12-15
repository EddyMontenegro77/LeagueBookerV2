const WebSocket = require('ws');
const { spawn } = require('child_process');

const wss = new WebSocket.Server({ port: 8081 });
console.log('WebSocket server listening on ws://localhost:8081');

wss.on('connection', (ws) => {
  console.log('Client connected');

  let userID = '';
  let key = '';
  let ffmpeg;

  // Esperamos el mensaje inicial que contendrá el userID y la key
  ws.once('message', (message) => {
    // Intentamos parsear el primer mensaje como JSON
    try {
      const data = JSON.parse(message);
      if (data.userID && data.key) {
        userID = data.userID;
        key = data.key;

        console.log(`Received userID: ${userID}, key: ${key}`);
        const rutaRtmp = `rtmp://localhost:1935/live/${userID}?key=${key}`
        console.log(rutaRtmp)
        // Ahora configuramos FFmpeg con la URL dinámica
        ffmpeg = spawn('ffmpeg', [
          '-i', 'pipe:0',           // Entrada desde stdin
          '-c:v', 'libx264',        // Codec de video
          '-f', 'flv',              // Formato de salida FLV
           rutaRtmp// URL RTMP dinámica
        ]);

        // Manejo de errores de FFmpeg
        ffmpeg.on('error', (err) => {
          console.error('FFmpeg error:', err);
        });

        ffmpeg.stdout.on('data', (data) => {
          console.log(`FFmpeg stdout: ${data}`);
        });

        ffmpeg.stderr.on('data', (data) => {
          console.error(`FFmpeg stderr: ${data}`);
        });

        // Luego de recibir el userID y la key, escuchamos los datos binarios
        ws.on('message', (message) => {
          // Enviamos los datos del stream de video a FFmpeg
          if (ffmpeg) {
            ffmpeg.stdin.write(message);
          }
        });

      } else {
        console.error('Invalid message: Missing userID or key');
      }
    } catch (err) {
      console.error('Error parsing message:', err);
    }
  });

  // Maneja la desconexión del cliente
  ws.on('close', () => {
    console.log('Client disconnected');
    if (ffmpeg) {
      ffmpeg.stdin.end(); // Finaliza la entrada de datos a FFmpeg
    }
  });
});
