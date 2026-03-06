const { spawn } = require('child_process');
const path = require('path');

const projectDir = __dirname;

// First install dependencies
console.log('Installing dependencies...');
const install = spawn('npm', ['install'], {
  cwd: projectDir,
  stdio: 'inherit',
  shell: true
});

install.on('close', (code) => {
  if (code !== 0) {
    console.error(`npm install failed with code ${code}`);
    process.exit(code);
  }
  
  // Then run dev server
  console.log('\nStarting dev server...');
  const dev = spawn('npm', ['run', 'dev'], {
    cwd: projectDir,
    stdio: 'inherit',
    shell: true
  });
  
  dev.on('close', (code) => {
    console.log(`Dev server exited with code ${code}`);
    process.exit(code);
  });
});
