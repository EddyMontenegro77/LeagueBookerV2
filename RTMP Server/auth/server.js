const express = require('express');
require('dotenv').config();
const app = express();
const axios = require('axios'); // Importa axios
const net = require('net');

app.use(express.urlencoded());

app.post("/auth", async function (req, res) {
  console.log("Llego desde OBS ")
  const streamUser = req.body.name
  const streamkey = req.body.key;

  console.log(streamUser,streamkey)

  const hlsUrl = `http://localhost:8080/hls/${streamUser}.m3u8`
  const backendUrl = `http://localhost:3000/api/friendlymatch/updateStats/13`;

  //TODO: Agregar que sea un rol administrador que esta logeado / y que mande la llave super secreta
  // Body tendria que venir USERID?key=SECRET_KEY

  try {
    // Realiza la llamada GET al endpoint de verificación
    const response = await axios.get(`http://host.docker.internal:3000/api/streaming/verify-credentials/${streamUser}/${streamkey}`);

    // Procesa la respuesta según el resultado
    if (response.status === 200) {



      const client = new net.Socket();
      const host = 'host.docker.internal';
      const port = 5000;

      // Conectar al servidor
      client.connect(port, host, () => {
        console.log('Connected to server');
        const message = `${hlsUrl},${backendUrl}`;
        client.write(message); // Enviar datos
        console.log(`Sent: ${message}`);
      });

      // Envía las URLs al socket


      res.status(200).send();
      return
    } else {
      res.status(403).send();
      return
    }
  } catch (error) {
    res.status(500).send();
  }



});

app.listen(8000, function () {
  console.log("Listening on port 8000!");
});