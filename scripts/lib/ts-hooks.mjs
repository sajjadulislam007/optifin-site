// Lets plain Node load the site's data files (src/data/*.ts). Node strips the
// types itself; this hook only adds the ".ts" that Astro-style imports such as
// `import { LAUNCH } from "./site"` leave out.
export async function resolve(specifier, context, nextResolve) {
  if (/^\.\.?\//.test(specifier) && !/\.[cm]?[jt]s$/.test(specifier) && context.parentURL?.endsWith(".ts")) {
    try {
      return await nextResolve(`${specifier}.ts`, context);
    } catch {
      // Fall through to the normal resolution and its error.
    }
  }
  return nextResolve(specifier, context);
}
