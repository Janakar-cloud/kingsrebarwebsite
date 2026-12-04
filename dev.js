// Development server entry point with environment setup for Linux
if (process.platform === 'linux') {
  process.env.TURBOPACK = '0';
  process.env.NEXT_DISABLE_SWC_WASM = '1';
}

// Now require and run next dev
const { execSync } = require('child_process');

try {
  execSync('npx next dev', { stdio: 'inherit', cwd: __dirname });
} catch (error) {
  process.exit(1);
}