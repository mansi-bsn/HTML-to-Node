const express = require('express');
const ejs = require('ejs');
const router = require('./routes/index-route');
const PORT = 3000;
const app = express();

app.use(express.static('public'));

app.set('view engine', 'ejs');

app.use('/', router);

app.use('/about', router);

app.use('/contact', router);

app.use('/service', router);

app.use('/one-page-slide', router);

app.use('/one-page-image', router);

app.listen(PORT, (err) => {
    if (!err){
        console.log(`Server is running on port ${PORT}`);
    }else{
        console.log(err);
    }
})

