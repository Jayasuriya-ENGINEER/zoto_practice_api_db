const supabase=require('../config/supabase');

const registerRestaurant = async(req,res,next)=>
{
    try{
        //first retrive the details from the url
        const { uid , latitude , longitude} = req.body;
        //validating
        if(!uid || !latitude || !longitude)
        {
             return res.status(400).json({
                success: false,
                msg: "needs uid , lat and long"
            });
        }

        const lat=Number(latitude);
        const lon=Number(longitude);

        //to check the lat ad long
        if (
            !Number.isFinite(lat) ||
            !Number.isFinite(lon) ||
            lat < -90 || lat > 90 ||
            lon < -180 || lon > 180
        ) {
            return res.status(400).json({
                success: false,
                message: 'Invalid latitude or longitude'
            });
        }

        //next check if the user is already registered as a restaurant or not
        const {data:user , error:useerror}= await supabase .from('users').select('uid,role').eq('uid',uid).maybeSingle(); //becux may or may not exist
        if(useerror)
        {
            throw useerror;
        }

        if(!user)
        {
            return res.status(404).json({
                status: false,
                msg: "user didnot exist"
            });
        }

        if(user.role !== 'restaurant')
        {
            return res.status(403).json({
                status: false,
                msg: "user is not a restaurant"
            });
        }

        //if everything is right then just insert the data
            const { data:rest, error:resterr } = await supabase
            .from('restaurants')
            .insert({
                uid,
                location: `SRID=4326;POINT(${lon} ${lat})` //for location coverstion
            })
            .select('rid, uid, location, rating')
            .single();

        if(resterr)
        {
            if(resterr.code=== '23505')
            {
                return res.json(
                    {
                        status: false,
                        msg: "user already exists"
                    }
                );
            }

            throw resterr;
        }

        //if everything is done , then the user is created
        return res.status(201).json(
            {
                status: true,
                msg: "restaurant is created successfuly",
                rest
            }
        );
    }
    catch(error)
    {
      next(error);
    }

}

module.exports= {registerRestaurant};