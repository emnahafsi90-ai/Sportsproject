// import app.js
const app = require('./backend/app');

// listen to requests
// http//localhost/3000
app.listen(3000, () => {
    console.log("server is running ou PORT 3000 ..."); 
});