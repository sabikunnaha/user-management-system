const express = require('express')
const cors = require('cors');
const app = express()
const port = process.env.PORT || 3000

app.use(cors())
app.use(express.json());

app.get('/', (req, res) => {
  res.send('MY user server is running')
})

const users =[
    {id:1, name:'Hossen', email:'hossen@gmail.com'},
    {id:2, name:'Hosain', email:'hosain@gmail.com'},
    {id:3, name:'Hasem', email:'hasem@gmail.com'}
];

app.get('/users', (req, res)=>{
    res.send(users)
})

app.post('/users', (req, res)=>{
  console.log('users post method')
  console.log(req.body);
  const newUser = req.body;
  newUser.id =users.length +1;
  res.send(newUser);
})

app.listen(port, () => {
  console.log(` User surver is running on port: ${port}`)
})