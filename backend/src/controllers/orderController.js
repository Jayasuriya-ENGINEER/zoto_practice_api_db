const supabase = require('../config/supabase')



// =============================== 
const createOrder=async(req , res , next)=>
{
     try{
        const uid=req.user.uid;
        const {aid,items}=req.body;
        
        if(!aid || !items || items.length === 0)
        {
            return res.status(400).json({
                status: false,
                msg: "must declare aid and item cart"
            });
        }

        const{data,error} = await supabase.rpc('order_create',
            {
                p_uid: uid,
                p_aid: aid,
                p_items: items
            }
        );

        //from here we need to call the another function for order assignemnt    

        if(error)
        {
            throw error;
        }
        res.status(200).json({
            status: true,
            msg: "your order placed successfully",
            data
        });
       

    }catch(error)
    {
        next(error);
    }
}

module.exports={createOrder};