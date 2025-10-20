import express from 'express';

const PORT = 3000;
const app = express();

app.get('/', (req, res) => {
  res.send('Hello Express');
});

app.get('/tasks', (req, res) => {
  res.send(tasks);
});

app.listen(PORT, () => {
  console.log(`Sever Started on ${PORT}`);
});
