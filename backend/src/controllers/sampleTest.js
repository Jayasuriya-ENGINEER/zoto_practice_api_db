const supabase=require('../config/supabase');

const getrid=async(req , res , next)=>
{
    try{
        const id = req.user.uid;
        const role= req.user.role;

        if(role === 'consumer' || role === 'raider')
        {
            return res.json({
                status: false,
                msg: "soory you didn't have the rid"
            });
        }

        const {data,error}= await supabase.from('restaurants').select('rid').eq('uid',id).single();
        if(error)
        {
            throw error;
        }

        return res.status(200).json({
            status: true,
            msg: "successfully retrived data",
            data
        });

    }catch(error)
    {
        next(error);
    }
}

module.exports= {getrid};