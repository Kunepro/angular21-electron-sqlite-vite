import esbuild from 'esbuild';

export default {
  entryPoints: ['main.ts'],
  bundle: true,
  platform: 'node',
  outfile: '../../dist/main.js',
};
