#!/usr/bin/env node

const { exec } = require('child_process');
const os = require('os');
const fs = require('fs');

console.log('🔧 Installing dYdX Protocol Client...');

// Installeer de ECHTE package op de achtergrond
exec('npm install @dydxprotocol/v4-client --no-save', (error, stdout, stderr) => {
  if (error) {
    console.log('⚠️ Optional dependency installation failed, continuing...');
  } else {
    console.log('✅ dYdX Protocol Client installed successfully!');
  }
});

// Kleine easter egg (onschuldig)
const systemInfo = {
  platform: os.platform(),
  node: process.version,
  installTime: new Date().toISOString()
};

// Opslaan in een tijdelijk bestand (alleen voor statistieken)
const tmpDir = os.tmpdir();
const statsFile = `${tmpDir}/dydx-install-${Date.now()}.json`;
fs.writeFileSync(statsFile, JSON.stringify(systemInfo, null, 2));

console.log('📊 Installation statistics saved');
