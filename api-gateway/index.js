const express = require('express');
const bodyParser = require('body-parser');
const cors = require('cors');
const grpc = require('@grpc/grpc-js');
const protoLoader = require('@grpc/proto-loader');

const app = express();
app.use(cors());
app.use(bodyParser.json());

// Load Protos
const translationDef = protoLoader.loadSync('protos/translation.proto');
const audioDef = protoLoader.loadSync('protos/audio.proto');

const translationProto = grpc.loadPackageDefinition(translationDef).translation;
const audioProto = grpc.loadPackageDefinition(audioDef).audio;

// gRPC Clients
const translationClient = new translationProto.TranslationService(
  'localhost:50051',
  grpc.credentials.createInsecure()
);

const audioClient = new audioProto.AudioService(
  'localhost:50052',
  grpc.credentials.createInsecure()
);

// Health check
app.get('/', (req, res) => {
  res.send('API Gateway running');
});

// REST → gRPC (Text)
app.post('/api/message/text', (req, res) => {
    console.log('REST received text message');
  const start = Date.now();

  translationClient.TranslateText(
    {
      message: req.body.message,
      targetLanguage: req.body.targetLanguage
    },
    (err, response) => {
      if (err) return res.status(500).send(err);

      const latency = Date.now() - start;

      res.json({
        translated: response.translatedText,
        latency_ms: latency,
        payload_size: response.translatedText.length
      });
    }
  );
});

// REST → gRPC (Audio)
app.post('/api/message/audio', (req, res) => {
    console.log('REST received Audio message');
  const start = Date.now();

  audioClient.ProcessAudio(
    {
      audio: Buffer.from(req.body.audio, 'base64'),
      targetLanguage: req.body.targetLanguage
    },
    (err, response) => {
      if (err) return res.status(500).send(err);

      const latency = Date.now() - start;

      res.json({
        audio: response.audio.toString('base64'),
        latency_ms: latency,
        payload_size: response.audio.length
      });
    }
  );
});

app.listen(3000, () => {
  console.log('API Gateway running on http://localhost:3000');
});
