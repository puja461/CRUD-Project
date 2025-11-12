const express =require('express');
const app = express();
const appRoute = require('./app');
const {PORT} =require('./src/config/envConfig.js');
const connectDB = require('./src/config/db');


app.use(express.json());
connectDB();

app.listen(PORT, () => {
   try{
    console.log('server is running');
   }
  catch(error){
    console.log(error);
  }
});