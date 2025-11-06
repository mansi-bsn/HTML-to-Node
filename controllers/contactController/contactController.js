const contactController = (req, res) => {
    console.log("Contact page accessed");
    res.render('contact');
}

module.exports = contactController;