import express from "express"

const router = express.Router();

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

router.get("/", (req,res)=>{
//    console.log(req.query)
//    fakeDB.push(req.query)
    res.json ({
        message: "to do get method",
        users: fakeDB
    })
    console.log(fakeDB);
    
})

router.post("/", (req,res)=>{

    fakeDB.push(req.body)
    res.json ({
        message: "to do post method"
    })
})


router.put("/", (req,res)=>{
    console.log(req.body, "from put");
    
    res.json ({
        message: "to do put method"
    })
})


router.delete("/:id", (req,res)=>{
  console.log(req.params, "from delete");
    res.json ({
        message: "to do delete method"
    })
})
export default router;