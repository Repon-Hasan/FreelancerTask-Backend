const express = require ('express');
const { MongoClient, ServerApiVersion, ObjectId } = require('mongodb');
const cors = require('cors');
require('dotenv').config()
const app =express();




const uri = `mongodb+srv://${process.env.DB_USER}:${process.env.DB_PASS}@cluster0.brijjkn.mongodb.net/?retryWrites=true&w=majority&appName=Cluster0`;

const client = new MongoClient(uri, {
  serverApi: {
    version: ServerApiVersion.v1,
    strict: true,
    deprecationErrors: true,
  }
});

async function run() {
  try {
    // Connect the client to the server	(optional starting in v4.7)
    await client.connect();

const userTask = client.db('userTask').collection('Task')

      app.post('/task', async(req,res)=>{
    const newTask= req.body;
   const  {title, deadline, ...rest }=req.body;
   
    const newTas1={
      title, deadline: new Date(deadline)
, ...rest 
    }
    console.log(newTas1)
    console.log(newTask);

    const result= await userTask.insertOne(newTask);
    res.send(result);

  })

    app.get('/task', async(req,res)=>{
   
    //const result = await userTask.find().limit(6).sort({ deadline: 1 }).toArray()
    const result = await userTask.find().toArray()
                
  ;
    res.send(result)
  })
    app.get('/task/home', async(req,res)=>{
   
    const result = await userTask.find().limit(6).sort({ deadline: 1 }).toArray()
    
                
  ;
    res.send(result)
  })

    app.get('/task/:id',async (req,res)=>{
     const id = req.params.id;
     const query={_id: new ObjectId(id)};
     const result= await userTask.findOne(query);
     res.send(result);
  })

    app.get('/update/:id',async (req,res)=>{
     const id = req.params.id;
     const query={_id: new ObjectId(id)};
     const result= await userTask.findOne(query);
     res.send(result);
  })
  
    app.get('/update/:id',async (req,res)=>{
     const id = req.params.id;
     const query={_id: new ObjectId(id)};
     const result= await userTask.findOne(query);
     res.send(result);
  })

      app.put('/update/:id',async (req,res)=>{
        const id= req.params.id;

        const filter = {_id: new ObjectId(id)};

        const options = { upsert: true };

              const updatedTask=req.body
              
        const update = { $set: 
updatedTask


        };

        const result = await userTask.updateOne(filter,update,options);

        res.send(result)

  })

  
  app.delete("/task/:id", async (req,res)=>{
    const id = req.params.id
    const query= {_id: new ObjectId(id)}
        const result = await userTask.deleteOne(query);
        res.send(result);

  })

  // PUT or PATCH route
// app.patch('/tasks/:id/bid', async (req, res) => {
//   const taskId = req.params.id;
//   console.log("hello tryrtytry")
//    const query = {_id: new ObjectId(taskId)};
//          const update = { $set: 
         
// };

// });


app.patch('/tasks/:id/bid', async (req, res) => {
  const taskId = req.params.id;
  const query = { _id: new ObjectId(taskId) };
  try {
    const update = { $inc: { bidsCount: 1 } };
    const result = await userTask.updateOne(query, update);
       if (result.modifiedCount > 0) {
      res.send({ success: true });
    } else {
      res.send({ success: false, error: "Task is not found or already updated." });
    }
  }
   catch (error) {
    console.error("Error updating bid count:", error);
    
  }

});


    await client.db("admin").command({ ping: 1 });
    console.log("Pinged your deployment. You successfully yes pass connected to MongoDB!");
  } finally {
    // Ensures that the client will close when you finish/error
    //await client.close();
  }
}
run().catch(console.dir);




const port= process.env.PORT;
app.use(cors());
app.use(express.json())



app.get('/',(req,res)=>{
    res.send("Hello backend");
    console.log("hi")
})








  



app.listen(port,()=>{
    console.log(`Server is running at http://localhost${port}`)
})