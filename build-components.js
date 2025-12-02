import { build } from "esbuild";
import fs from "fs";
import path from "path";
import React from "react";
import ReactDOMServer from "react-dom/server";

const componentsDir = path.resolve("src/components");
const outputDir = path.resolve("dist/components");

// Ensure output directory exists
fs.mkdirSync(outputDir, { recursive: true });

// Find all .tsx files
const components = fs
  .readdirSync(componentsDir)
  .filter((f) => f.endsWith(".tsx"));

async function bundleComponents() {
  for (const file of components) {
    const componentPath = path.join(componentsDir, file);
    const componentName = file.replace(".tsx", "");

    console.log(`Bundling ${file}...`);

    await build({
      entryPoints: [componentPath],
      outfile: path.join(outputDir, `${componentName}.js`),
      bundle: true,
      platform: "node",
      format: "esm",
      jsx: "automatic",
      external: ["react", "react-dom", "react-dom/server"],
    });

    // Generate SSR wrapper
    const wrapperPath = path.join(outputDir, `${componentName}.ssr.js`);
    const wrapperContent = `
      import Component from './${componentName}.js';
      import React from 'react';
      import ReactDOMServer from 'react-dom/server';

      export function render(props = {}) {
        return ReactDOMServer.renderToString(React.createElement(Component, props));
      }
    `;

    fs.writeFileSync(wrapperPath, wrapperContent);
  }

  console.log("All components bundled!");
}

bundleComponents();
