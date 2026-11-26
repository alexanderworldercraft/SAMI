const assert=require('node:assert/strict');
const SMTPConnection=require('nodemailer/lib/smtp-connection');
const c=new SMTPConnection({requireTLS:true});let command;
c._sendCommand=value=>{command=value;};
c.secure=false;
c._actionEHLO('250-example.invalid\n250 AUTH PLAIN');
assert.equal(command,'STARTTLS');assert.deepEqual(c._supportedAuth,[]);
console.log(JSON.stringify({networkUsed:false,maliciousInputUsed:false,requireTLS:true,requestedCommand:command,authScanBeforeTLS:false}));
