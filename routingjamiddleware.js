const express = require('express');
const app = express();


app.use(express.json());

app.post('/kayttaja', (req, res) => {
console.log(req.body);
res.send('Vastaanotettu kayttaja: ' + JSON.stringify(req.body));

app.use((req, res, next) => {
    console.log('Middleware suoritettu onnistuneesti! Metodi:', req.method, 'Reitti:', req.url);
        next();
    });

});

app.get('/', (req, res) => {
  res.send('Serveri toimii');
});


app.get('/kayttaja/:id', (req, res) => {
  res.send('Kayttajan id on: 24' + req.params.id);
});


app.get('/kayttaja/:Maikl/:Monrow', (req, res) => {
  res.send('Hei ' + req.params.Maikl + ' ' + req.params.Monrow);
});

app.listen(3000, () => {
  console.log('Serveri toimii tassa osoitteessa = http://localhost:3000');
});

