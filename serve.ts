import { createServer } from 'node:http'; import { readFileSync, statSync } from 'node:fs'; import { extname, join } from 'node:path';
const types:Record<string,string>={'.html':'text/html','.js':'text/javascript','.css':'text/css'};
createServer((req,res)=>{const p=(req.url||'/').split('?')[0];const f=join(process.cwd(),'game',p==='/'?'/index.html':p);try{res.setHeader('Content-Type',types[extname(f)]||'application/octet-stream');res.end(readFileSync(f))}catch{res.statusCode=404;res.end('not found')}}).listen(8080);
