const grpc = require('@grpc/grpc-js');
const protoLoader = require('@grpc/proto-loader');

const packageDef = protoLoader.loadSync('../protos/audio.proto');
const proto = grpc.loadPackageDefinition(packageDef).audio;

function ProcessAudio(call, callback) {
    console.log('gRPC Audio Service called');
  // Dummy processing: return same audio
  callback(null, {
    audio: call.request.audio
  });
}

const server = new grpc.Server();
server.addService(proto.AudioService.service, { ProcessAudio });

server.bindAsync(
  '0.0.0.0:50052',
  grpc.ServerCredentials.createInsecure(),
  () => {
    console.log('Audio gRPC Service running on port 50052');
    server.start();
  }
);
