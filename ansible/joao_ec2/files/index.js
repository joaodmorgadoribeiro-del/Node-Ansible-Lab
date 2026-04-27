const app = require('express')();
app.get('/', (_req, res) => res.send('Server up 🎉'));
app.listen(3000, () => console.log('Listening on 3000'));
