const express = require("express")
const app = express()

app.use(express.json());

const notes=[];

// app.post("/notes",(req,res)=>{
//     notes.push(req.body)

//     res.status(201).json({
//         massage : "note created scessfully"
//     })
// })


app.post("/notes",(req,res)=>{

    notes.push(req.body)

    res.status(201).json({
        massage:"create sucessfulyy second time"
    })
})

app.get("/notes",(req,res)=>{

    res.status(200).json({
        message:"get method created",
        notes: notes
    })
})

app.delete("/notes/:index",(req,res)=>{
    
    const index = req.params.index
    delete notes[index]
    
    res.status(200).json({
        message:"note deleted sucessfully"
    })
}

)
// app.delete("/notes/:index",(req,res)=>{
   
//     const index = req.params.index
//     delete notes[index]

//     res.status(201).json({
//         message:"deleted"
//     })
// })


app.patch("/notes/:index",(req,res)=>{

    const index = req.params.index
    const description = req.body.description

    notes[index].description = description
  
    res.status(200).json({
        message:"updated sucessfully"

    })
})

module.exports = app