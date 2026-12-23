const supabase = require('../config/supabase');

//now extract the available raiders
const assignmentRaider=async(did , next)=>
{
    
    try{

        const{data:destarray,error:derr}=await supabase.rpc('get_near_dist',{
            did: did
        }); 

        if(derr)
        {
            throw derr;
        }

        //now iterte from the destarray and give them a time period, and within the time limit reserve the raider
        destarray.forEach((dloc)=>
        {
            
        })

        
        
        const {data:user,error:uerr}=await supabase.from('users').select('uid').eq('role','raider');
        if(uerr)
        {
            throw uerr;
        }

        data.forEach((users)=>
        {

        })

    }catch(error)
    {
        next(error);
    }
}