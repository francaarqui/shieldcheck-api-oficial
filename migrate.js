import fs  
const content = fs.readFileSync('server.js.backup', 'utf-8');  
fs.writeFileSync('migrate.js', 'console.log(\" Migration Script "ready\);'); 
