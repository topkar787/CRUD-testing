const express = require('express');
const app = express();
const port = 3000;
app.use(express.json());

let teaData = [];
let nextId = 1;

app.post('/teas' , (req , res) => {

    const {name , price} = req.body;
    const newTea = {id:nextId++ ,name , price };
    teaData.push(newTea);
    res.status(201).send(newTea);
});


app.get('/teas' , (req , res) => {
    res.status(200).send(teaData);
});

app.get('/teas/:id' , (req, res) => {
    const tea = teaData.find(t => t.id === parseInt(req.params.id));
    if(!tea)
    {
        return res.status(404).send('tea not found 404');
    }
    res.status(200).send(tea);
});

app.put('/teas/:id' , (req, res) => {
    const tea = teaData.find(t => t.id === parseInt(req.params.id));
    if(!tea)
    {
        return res.status(404).send('tea not found 404');
    }

    const {name , price} = req.body;
    tea.name = name;
    tea.price = price;
    res.send(200).send(tea);
});

//delete tea
app.delete('/teas/:id' , (req ,res)=> {
    const Index = teaData.findIndex(r => r.id === parseInt(req.params.id));
    if(Index === -1)
    {
        return res.status(404).send('teanot found');

    }
    teaData.splice(Index, 1);
    return res.status(204).send('deleted')
});


app.listen(port, () => {
    console.log(`Server is running on http://localhost:${port}`);
});