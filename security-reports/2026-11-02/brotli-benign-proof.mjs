import http from 'node:http';
import { brotliCompressSync } from 'node:zlib';
import { fetchMedia } from './extension/companion/src/network.mjs';
const expected=Buffer.from('SAMI synthetic harmless media response');
const encoded=brotliCompressSync(expected);
const server=http.createServer((req,res)=>{res.writeHead(200,{'content-type':'application/octet-stream','content-encoding':'br','content-length':encoded.length});res.end(encoded);});
try {
 await new Promise((resolve,reject)=>{server.once('error',reject);server.listen(0,'127.0.0.1',resolve);});
 const url=`http://127.0.0.1:${server.address().port}/synthetic`;
 const {response}=await fetchMedia(url,{url,headers:{}});
 const body=Buffer.from(await response.arrayBuffer());
 if(!body.equals(expected))throw new Error('Unexpected body');
 console.log(JSON.stringify({node:process.version,bundledBrotli:process.versions.brotli,scope:'loopback synthetic response only',contentEncoding:response.headers.get('content-encoding'),decodedBytes:body.length,automaticBrotliDecodingReached:true,maliciousInputUsed:false},null,2));
} finally {server.closeAllConnections();await new Promise(resolve=>server.close(resolve));}
