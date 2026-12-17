import { registerHooks } from 'node:module';

// Use Node's built-in TypeScript stripping, with the same source alias as Vite.
// No optional/transitive tsx installation is required for the CAD unit tests.
registerHooks({
  resolve(specifier, context, nextResolve) {
    const mapped = specifier.startsWith('@/')
      ? new URL(`../src/${specifier.slice(2)}`, import.meta.url).href
      : specifier;
    try {
      return nextResolve(mapped, context);
    } catch (error) {
      if (error.code !== 'ERR_MODULE_NOT_FOUND' ||
          !/^(?:\.{1,2}\/|file:)/.test(mapped) || /\.[a-z0-9]+$/i.test(mapped)) throw error;
      for (const suffix of ['.ts', '.tsx', '/index.ts']) {
        try { return nextResolve(mapped + suffix, context); } catch (candidateError) {
          if (candidateError.code !== 'ERR_MODULE_NOT_FOUND') throw candidateError;
        }
      }
      throw error;
    }
  },
});
