const supabase=require('../config/supabase');

const getBalance=async(req , res , next)=>
{
    try{

        const uid=req.user.uid;
        if(!uid)
        {
            return res.status(400).json({
                status: false,
                msg: "the return is false"
            });
        }

        const {data,error}=await supabase.from('wallets').select('*').eq('uid',uid).single();
        if(error)
        {
            throw error;
        }

        return res.status(200).json({
            status:true,
            msg:"retrived balance",
            data
        });

    }catch(error)
    {
        next(error);
    }
}

module.exports=getBalance