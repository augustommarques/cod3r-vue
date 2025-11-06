module.exports = app => {
    const save = (req, res) => {
        res.send('Usuario salvo com sucesso');
    }

    return { save };
}