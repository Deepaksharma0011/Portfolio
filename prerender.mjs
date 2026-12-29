// Render the same home components into the production HTML for crawlers and slow connections.
import { createHash } from 'node:crypto'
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
  const out=process.env.OUTPUT_DIR ?? 'dist'
  const files=await readdir(join(out,'assets'))
  const raw=renderToStaticMarkup(React.createElement(Home))
  const shared=new Map()
  const markup=raw
    .replace(/(?:\/src)?\/assets\/(headshot|portrait|chartlarge|chart)\.webp/g, (_,name)=>{
      const file=files.find(f=>f.startsWith(name+'-') && f.endsWith('.webp'))
      if(!file) throw new Error('Missing production image '+name)
      return '/assets/'+file
    })
    .replace(/(<svg [^>]*class="lucide lucide-(github|eye|external-link|circle-check)\b[^>]*>)(.*?)<\/svg>/g,
      (_,open,name,paths)=>{
        if (!shared.has(name)) {
          shared.set(name, paths)
          return open+'<g id="icon-'+name+'">'+paths+'</g></svg>'
        }
        return open+'<use href="#icon-'+name+'"/></svg>'
      })
  const page=await readFile(join(process.env.OUTPUT_DIR ?? 'dist','index.html'),'utf8')
  const css=await readFile(join(out,page.match(/href="(\/assets\/[^"]+\.css)"/)[1]),'utf8')
  const guide=await bundle({entryPoints:['src/chat-entry.tsx'],jsx:'automatic',bundle:true,minify:true,
    format:'esm',alias:{'@':join(process.cwd(),'src')},write:false})
  const bytes=guide.outputFiles[0].contents
  const guideName='guide-'+createHash('sha256').update(bytes).digest('hex').slice(0,16)+'.js'
  await writeFile(join(out,'assets',guideName),bytes)
  const script=(await readFile('src/enhance.js','utf8')).replace('/assets/guide.js','/assets/'+guideName)
  const {code}=await transform(script,{
    minify:true,format:'esm',define:{SKILLS:JSON.stringify(skills),ROLES:JSON.stringify(roles)}
  })
  const html = page.replace(/<script type="module"[^>]*><\/script>/g,'')
    .replace(/<link rel="stylesheet"[^>]*>/,()=>'<style>'+css+'</style>')
    .replace(/<div id="root">[\s\S]*?<\/div>/,()=>'<div id="root">'+markup+'</div>')
    .replace('</body>',()=>'<div id="guide">'+renderToStaticMarkup(React.createElement(Chatbot))+'</div><script type="module">'+code+'</script></body>')
  await writeFile(join(out,'index.html'),html)
} finally {
  await rm(dir,{recursive:true,force:true})
}
