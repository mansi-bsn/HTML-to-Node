const defaultController = (req, res) => {
    console.log("Home page accessed");
    res.render('home');
}

module.exports = defaultController;