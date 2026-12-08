const QRCode = require('qrcode');
const fs = require('fs');

const url = 'https://aborigenstyles.shop';

QRCode.toString(url, { type: 'svg' }, function (err, svg) {
  if (err) throw err;
  fs.writeFileSync('aborigen_qr.svg', svg);
  console.log('QR guardado como aborigen_qr.svg');
});