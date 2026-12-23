const { mkdirSync, writeFileSync } = require('node:fs');
const path = require('node:path');
const { X509Certificate } = require('node:crypto');
const selfsigned = require('selfsigned');

async function generateCerts() {
  const pems = await selfsigned.generate(
    [{ name: 'commonName', value: 'localhost' }],
    {
      days: 36500,
      keySize: 2048,
      algorithm: 'sha256',
      extensions: [
        { name: 'basicConstraints', cA: true },
        {
          name: 'subjectAltName',
          altNames: [
            { type: 2, value: '127.0.0.1' },
            { type: 2, value: '::1' },
            { type: 2, value: 'localhost' }
          ]
        }
      ]
    }
  );

  const certsDir = path.join(__dirname, '.certs');
  mkdirSync(certsDir, { recursive: true });

  writeFileSync(path.join(certsDir, 'createTestServer.key'), pems.private);
  writeFileSync(path.join(certsDir, 'createTestServer.cert'), pems.cert);
}

generateCerts().catch((err) => {
  console.error(err);
  process.exit(1);
});
