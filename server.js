import express from "express"

const app = express();
const PORT = 8000

// make post data available in req body
app.use(express.json())



let fakeDB =[
    {
        id:1,
        fName:"Braz",
        lName:"Gurs"
    },
    {
        id:2,
        fName:"Brazzy",
        lName:"Guragain"
    },
    {
        id:3,
        fName:"Brazman",
        lName:"Gurs"
    }
]

app.get("/", (req,res)=>{
//    console.log(req.query)
//    fakeDB.push(req.query)
    res.json ({
        message: "to do get method",
        users: fakeDB
    })
    console.log(fakeDB);
    
})

app.post("/", (req,res)=>{

    fakeDB.push(req.body)
    res.json ({
        message: "to do post method"
    })
})


app.put("/", (req,res)=>{
    console.log(req.body, "from put");
    
    res.json ({
        message: "to do put method"
    })
})


app.delete("/:id", (req,res)=>{
  console.log(req.params, "from delete");
    res.json ({
        message: "to do delete method"
    })
})

app.listen(PORT, (error)=>{
    error ? console.log(error)
    : console.log(`server is working at http://localhost:${PORT}` )
})


