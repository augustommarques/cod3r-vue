module.exports = app => {
    app.route('/users')
    .post((req, res) => {
        res.send('Hello World');
    });
}