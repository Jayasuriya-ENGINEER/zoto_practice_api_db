const express=require('express');
const cors=require('cors');

//now initilise it
const app=express();
app.use(cors());
app.use(express.json());

//now initilise the supabase
const supabase=require('./config/supabase');

const notFound = require('./middleware/notFound');
const errorHandler = require('./middleware/errorHandler');

app.get('/health',(req,res)=>{
    //but no need for the req at this 
    res.json({
        success:'true',
        msg: 'it works'
    });
});

app.get('/check-sb',async(req,res,next)=>
{
try{

    const {data,error}=await supabase.from('users').select('uid').limit(1);
    
    if(error)
    {
        const dberr=new Error(error.message); //to get the content of the error we use the message format
        dberr.statusCode= 500;
        throw dberr;
    }

    res.json({
        success:'true',
        msg:'successfully connected to the db'
    });
}
catch(error)
{
    next(error);
}
}
);

//important order for middlewares


//first put the not fount middleware that is if any of the path doesn't match then it will look for the 404 middleware
//and if some errors will occur then it will call the err handling middleware

app.use(notFound);
app.use(errorHandler);

app.listen(3000,()=>{
    console.log('this is running in port 3000 ');
})