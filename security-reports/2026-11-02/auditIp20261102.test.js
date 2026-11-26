import { describe,it,expect,vi,afterEach } from 'vitest';
import { createServer } from '../server/createServer.js';
import { getClientIp } from '../controllers/logController.js';
let server;
afterEach(async()=>{await server?.close();vi.unstubAllEnvs();});
describe('confiance proxy - preuves audit',()=>{
 it('ignore les en-têtes transmis par une connexion non approuvée',async()=>{
  vi.stubEnv('SAMI_TRUSTED_PROXIES','loopback');
  server=createServer({publicUrl:'https://sami.test',trustProxy:true});
  server.get('/audit-ip',req=>({ip:getClientIp(req)}));
  const r=await server.inject({url:'/audit-ip',remoteAddress:'198.51.100.1',headers:{'x-forwarded-for':'203.0.113.50','x-real-ip':'203.0.113.51'}});
  expect(r.statusCode).toBe(200);expect(r.json()).toEqual({ip:'198.51.100.1'});
 });
 it('s’arrête au premier proxy non approuvé en partant du serveur',async()=>{
  vi.stubEnv('SAMI_TRUSTED_PROXIES','loopback');
  server=createServer({publicUrl:'https://sami.test',trustProxy:true});
  server.get('/audit-ip',req=>({ip:getClientIp(req)}));
  const r=await server.inject({url:'/audit-ip',remoteAddress:'127.0.0.1',headers:{'x-forwarded-for':'203.0.113.50, 198.51.100.2'}});
  expect(r.json()).toEqual({ip:'198.51.100.2'});
 });
});
