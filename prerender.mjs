// Render the same home components into the production HTML for crawlers and slow connections.
import { build as bundle, transform } from 'esbuild'
import { build } from 'vite'
import { readFile, writeFile, readdir, mkdtemp, rm } from 'node:fs/promises'
import { join } from 'node:path'
import { pathToFileURL } from 'node:url'
import React from 'react'
import { renderToStaticMarkup } from 'react-dom/server'
const dir = await mkdtemp(join(process.cwd(),'.render-'))
try {
  await build({configFile:false,resolve:{alias:{'@':join(process.cwd(),'src')}},esbuild:{jsx:'automatic'},build:{ssr:'src/pages/Index.tsx',outDir:dir,copyPublicDir:false,rollupOptions:{output:{entryFileNames:'home.mjs'}}}})
  const {default:Home, roles, skills, Chatbot} = await import(pathToFileURL(join(dir,'home.mjs')))
  const markup=renderToStaticMarkup(React.createElement(Home))
  const image=(await readdir(join(process.env.OUTPUT_DIR ?? 'dist','assets'))).find(file=>file.startsWith('headshot-'))
  const page=await readFile(join(process.env.OUTPUT_DIR ?? 'dist','index.html'),'utf8')
  const out=process.env.OUTPUT_DIR ?? 'dist'
  const css=await readFile(join(out,page.match(/href="(\/assets\/[^"]+\.css)"/)[1]),'utf8')
  const {code}=await transform(await readFile('src/enhance.js','utf8'),{
    minify:true,format:'esm',define:{SKILLS:JSON.stringify(skills),ROLES:JSON.stringify(roles)}
  })
  await bundle({entryPoints:['src/chat-entry.tsx'],jsx:'automatic',bundle:true,minify:true,
    format:'esm',alias:{'@':join(process.cwd(),'src')},outfile:join(out,'assets/guide.js')})
  const html = page.replace(/<script type="module"[^>]*><\/script>/g,'')
    .replace(/<link rel="stylesheet"[^>]*>/,()=>'<style>'+css+'</style>')
    .replace(/<div id="root">[\s\S]*?<\/div>/,()=>'<div id="root">'+markup.replace(/src="[^"]*headshot[^"]*\.webp"/,'src="/assets/'+image+'"')+'</div>')
    .replace('</body>',()=>'<div id="guide">'+renderToStaticMarkup(React.createElement(Chatbot))+'</div><script type="module">'+code+'</script></body>')
  await writeFile(join(out,'index.html'),html)
} finally {
  await rm(dir,{recursive:true,force:true})
}
