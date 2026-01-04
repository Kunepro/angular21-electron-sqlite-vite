import esbuild from 'esbuild';

export default {
  entryPoints: ['preload.ts'],
  bundle: true,
  platform: 'node',
  outfile: '../../dist/preload.js',
};
