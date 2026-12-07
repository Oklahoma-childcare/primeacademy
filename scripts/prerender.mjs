import {readFile,writeFile,mkdir} from 'node:fs/promises';
import {render,pages,title,business} from '../.ssr/entry-server.js';
const shell=await readFile('dist/index.html','utf8');
for(const p of [...pages,{path:'/404'}]){const dir=p.path==='/'?'dist':`dist${p.path}`;await mkdir(dir,{recursive:true}); const html=shell.replace(/<title>.*?<\/title>/,`<title>${title(p.path)}</title>`).replace('<div id="root"></div>',`<div id="root">${render(p.path)}</div>`);await writeFile(`${dir}/index.html`,html);if(p.path==='/404')await writeFile('dist/404.html',html);}
const domain=business.domain.replace(/\/$/,'');if(domain){await writeFile('dist/sitemap.xml',`<?xml version="1.0" encoding="UTF-8"?><urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">${pages.map(p=>`<url><loc>${domain}${p.path}</loc></url>`).join('')}</urlset>`);await writeFile('dist/robots.txt',`User-agent: *\nAllow: /\nSitemap: ${domain}/sitemap.xml\n`);}
