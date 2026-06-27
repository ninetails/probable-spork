import { Hono } from 'hono'
import { serveStatic } from 'hono/bun'
import { render } from '@lit-labs/ssr'
import { collectResult } from '@lit-labs/ssr/lib/render-result.js';
import { html } from 'lit'

const app = new Hono()

app.use('*', async (c, next) => {
  console.log(`[${c.req.method}] ${c.req.url}`)
  await next()
})

app.get('/public/*', serveStatic({
  root: './',
  onNotFound: (path, c) => {
      console.log(`${path} is not found, you access ${c.req.path}`)
    },
}))

const output = (ssrLoaded : string) => `
<!DOCTYPE html>
<html lang="en">
  <head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <title>Web components with SSR</title>
  </head>
  <body>
    <h1>Web components without SSR</h1>

    <h2>SSR with vanilla</h2>
    <blockquote>simple-counter.js</blockquote>
    <counter-button count="999">
      <template id="counter-template" shadowrootmode="open">
        <style>
          :host {
            display: inline-flex;
            gap: 0.5rem;
          }
          button {
            padding: 0.5rem 1rem;
            cursor: pointer;
          }
          span {
            font-weight: bold;
            font-size: 1.2rem;
          }
        </style>
        
        <button id="decrement-btn">
          <slot name="decrement-label">-</slot>
        </button>
        
        <span>
          <slot name="count" id="count-display">9</slot>
        </span>

        <button id="increment-btn">
          <slot name="increment-label">+</slot>
        </button>
      </template>

      <span slot="decrement-label">Decrement</span>
      <span slot="increment-label">Increment</span>
    </counter-button>

    <hr>

    <h2>template-counter</h2>
    <blockquote>template-counter.js</blockquote>
    <template-counter count="99">
      <span slot="label">Contador</span>
      <span slot="counter">999</span>
    </template-counter>

    <hr>

    <h2>flow using Lit</h2>
    <blockquote>main.js</blockquote>
    <simple-greeting name="Dynamic">
      <template shadowrootmode="open">
        <style>p { color: royalblue; }</style>
      </template>
      <span slot="name">World</span>
    </simple-greeting>

    <hr>

    <h2>SSR with Lit</h2>
    <blockquote>slot-counter.js</blockquote>
    ${ssrLoaded}

    <script type="importmap">
    {
      "imports": {
        "lit": "https://cdn.jsdelivr.net/gh/lit/dist@3/core/lit-core.min.js",
        "lit-html": "https://cdn.jsdelivr.net/npm/lit-html@3.3.3/+esm",
        "lit-html/private-ssr-support.js": "https://cdn.jsdelivr.net/npm/lit-html@3.3.3/private-ssr-support.js",
        "lit-html/directive.js": "https://cdn.jsdelivr.net/npm/lit-html@3.3.3/directive.js",
        "lit-html/directive-helpers.js": "https://cdn.jsdelivr.net/npm/lit-html@3.3.3/directive-helpers.js",
        "@lit-labs/ssr-client/lit-element-hydrate-support.js": "https://cdn.jsdelivr.net/npm/@lit-labs/ssr-client@1.1.8/lit-element-hydrate-support.js",
        "@webcomponents/template-shadowroot/template-shadowroot.js": "https://cdn.jsdelivr.net/npm/@webcomponents/template-shadowroot@0.2.1/template-shadowroot.js"
      }
    }
    </script>
    <script type="module" src="/public/main.js"></script>
    <script type="module">
      const litHydrateSupportInstalled = import('@lit-labs/ssr-client/lit-element-hydrate-support.js')
      if (!HTMLTemplateElement.prototype.hasOwnProperty('shadowRoot')) {
        const {hydrateShadowRoots} = await import('@webcomponents/template-shadowroot/template-shadowroot.js')
        hydrateShadowRoots(document.body)
      }
      
      await litHydrateSupportInstalled
      import('./public/slot-counter.js')
    </script>
    <script type="module" src="/public/simple-counter.js"></script>
    <script type="module" src="/public/template-counter.js"></script>
  </body>
</html>
`

function* renderCounter() {
  yield* render(html`
    <slot-value-counter>
      <button type="button">Increment</button>
    </slot-value-counter>
  `)
}

app.get('/', async (c) => {
  const ssrLoaded = await collectResult(renderCounter())
  console.log(ssrLoaded)
  return c.html(output(ssrLoaded))
})

app.get('/.well-known/appspecific/com.chrome.devtools.json', (c) => {
  return c.json({
    workspace: process.cwd(),
    uuid: crypto.randomUUID(),
  })
})

export default app
