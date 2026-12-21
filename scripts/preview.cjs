const fs=require('node:fs'),http=require('node:http');
const file=process.argv[2];
if(!file||!file.toLowerCase().endsWith('.html')||!fs.statSync(file).isFile())throw Error('请指定贺卡 HTML 文件');
const server=http.createServer((req,res)=>{
 if(req.headers.host!=='localhost:'+server.address().port||!['GET','HEAD'].includes(req.method))return res.writeHead(403).end();
 if(req.url==='/favicon.ico')return res.writeHead(204).end();
 if(req.url!=='/')return res.writeHead(404).end();
 res.writeHead(200,{'Content-Type':'text/html; charset=utf-8','Cache-Control':'no-store','Permissions-Policy':'camera=(self), microphone=()','X-Frame-Options':'DENY'});
 fs.createReadStream(file).on('error',()=>res.destroy()).pipe(res)
});
server.listen(0,'127.0.0.1',()=>console.log('http://localhost:'+server.address().port+'/'));
