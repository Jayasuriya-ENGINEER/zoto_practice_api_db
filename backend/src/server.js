const express=require('express');
const cors=require('cors');
//for swagger documentation
const swaggerUi = require('swagger-ui-express');
const swaggerSpec = require('./config/swagger');


//now initilise it
const app=express();
app.use(cors());
app.use(express.json());

//swagger documentation route
app.use('/api-docs', swaggerUi.serve, swaggerUi.setup(swaggerSpec));

//now initilise the supabase
const supabase=require('./config/supabase');

const notFound = require('./middleware/notFound');
const errorHandler = require('./middleware/errorHandler');
const userRoutes =require('./routes/userRoutes');
const restaurantRoutes = require('./routes/restaurantRoutes');
const productRoutes = require('./routes/productRoutes');


//for wallet management
const walletRoutes=require('./routes/walletRoutes')

//for adding address
const addressRoutes=require('./routes/addressRoutes');

//for order management
const ordermanagement=require('./routes/orderRoutes');

//for some sample testing purpose
const sample=require('./routes/sampletestpath');

//for temp testing
const authenticateUser = require('./middleware/authMiddleware');

app.get('/api/test-auth', authenticateUser, (req, res) => {
    res.json({
        status: true,
        msg: 'Authentication successful',
        user: req.user
    });
});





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

app.use('/api/users',userRoutes);
//for restaturant process
app.use('/api/restaurants',restaurantRoutes);
//for adding products
app.use('/api/products',productRoutes);
//for adding the addressroutes middleware
app.use('/api/address',addressRoutes);

//for wallet balance
app.use('/api/wallet',walletRoutes);

//for order management
app.use('/api/order',ordermanagement);

//for some testing purpose
app.use('/api/test',sample);

//important order for middlewares


//first put the not fount middleware that is if any of the path doesn't match then it will look for the 404 middleware
//and if some errors will occur then it will call the err handling middleware



app.use(notFound);
app.use(errorHandler);

app.listen(3000,()=>{
    console.log('this is running in port 3000 ');
})