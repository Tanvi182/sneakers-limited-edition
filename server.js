const port = process.env.PORT || 3000;;

const app = require('./src/app');

app.listen(port, (err) => {
    if(!err){
        console.log('Server is Running on port');
        return;
        
    }
    console.log('error on server port', err);
    
});