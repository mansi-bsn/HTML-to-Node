const aboutController = (req, res) => {
    console.log("About page accessed");
    res.render('about');
}

module.exports = aboutController;