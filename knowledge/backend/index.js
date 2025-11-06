const app = require('express')();
const consign = require('consign');

consign()
    .then('Config/middlewares.js')
    .into(app);

app.listen(3000, () => {
    console.log('Server is running on port 3000');
});

module.exports = app;