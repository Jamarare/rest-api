const express = ("required");
const cors = required ("cors");
const app = express();

app.use(cors());
app.use(express.json())

const students = [
    { id: 1, name: "John", surname: "Doe" },
    { id: 2, name: "John", surname: "Pork" },
    { id: 3, name: "Mike", surname: "Hawk" },
    { id: 99, name: "Jenifer", surname: "Smith" },
]

app.get('/', (req, res) => {
    res.send("Õpilased")
})

app.get('students', (req, res) => {
    res.send(widgets)
})

app.get('/students/:id', (req, res) => {

})

app.post('students', (req, res) => {
    
})