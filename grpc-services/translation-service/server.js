const grpc = require('@grpc/grpc-js');
const protoLoader = require('@grpc/proto-loader');

const packageDef = protoLoader.loadSync('../protos/translation.proto');
const proto = grpc.loadPackageDefinition(packageDef).translation;

// Dummy translation mapping
const translations = {
  fr: 'Bonjour',
  ur: 'سلام',
  de: 'Hallo'
};

function TranslateText(call, callback) {
    console.log('gRPC Translation Service called');
  const { message, targetLanguage } = call.request;

  callback(null, {
    translatedText: translations[targetLanguage] || message
  });
}

const server = new grpc.Server();
server.addService(proto.TranslationService.service, { TranslateText });

server.bindAsync(
  '0.0.0.0:50051',
  grpc.ServerCredentials.createInsecure(),
  () => {
    console.log('Translation gRPC Service running on port 50051');
    server.start();
  }
);
