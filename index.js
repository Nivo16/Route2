
import express from 'express'
const app = express();

app.use(express.json());
app.get('/employees', (req, res) => {
  res.json({ message: "This is the GET employees path" });
});

app.get('/managers', (req, res) => {
  res.json({ message: "This is the GET managers path" });
});

app.post('/employees', (req, res) => {
  res.json({ message: "This is the POST employees path and a new employee was added" });
});

app.post('/managers', (req, res) => {
  res.json({ message: "This is the POST managers path and a new user was added" });
});

app.put('/employees', (req, res) => {
  res.json({ message: "This is the PUT employees path and an employee was updated" });
});

app.put('/managers', (req, res) => {
  res.json({ message: "This is the PUT managers path and a manager was updated" });
});

app.delete('/employees', (req, res) => {
  res.json({ message: "This is the DELETE employees path and an employee was removed" });
});

app.delete('/managers', (req, res) => {
  res.json({ message: "This is the DELETE managers path and a manager was removed" });
});


app.patch('/employees', (req, res) => {
  res.json({ message: "This is the PATCH employees path and an employee was partially updated" });
});

app.patch('/managers', (req, res) => {
  res.json({ message: "This is the PATCH managers path and a manager was partially updated" });
});
const PORT = 3000;
app.listen(PORT, () => {
  console.log(`Server is running on http://localhost:${PORT}`);
});




    
