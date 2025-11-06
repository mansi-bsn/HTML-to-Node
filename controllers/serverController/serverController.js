const serverController = (req, res) => {
    console.log("Service page accessed");
    res.render('service');
}

module.exports = serverController;