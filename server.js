const { PeerServer } = require('peer');
PeerServer({
  port: process.env.PORT || 9000,
  path: '/',
  key: 'peerjs',
  proxied: true,
  allow_discovery: false
});
console.log('PeerServer запущен');
