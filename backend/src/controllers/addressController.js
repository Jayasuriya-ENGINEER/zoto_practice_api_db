const supabase = require('../config/supabase');

const addAddress = async(req , res , next )=>
{
    try{

        const uid=req.user.uid; //from jwt
        const {location_detail,latitude,longitude,address_type}=req.body;

        if(!location_detail || !latitude || !longitude || !address_type)
        {
            return res.status(400).json({
                status: false,
                msg: "give some valid informations"
            });
        }

        const lat=Number(latitude);
        const lon=Number(longitude);

         // Validate coordinates
        if (
            !Number.isFinite(lat) ||
            !Number.isFinite(lon) ||
            lat < -90 || lat > 90 ||
            lon < -180 || lon > 180
        ) {
            return res.status(400).json({
                success: false,
                msg: 'Invalid latitude or longitude'
            });
        }

        //for address types
         const validTypes = ['home', 'work', 'other'];

        if(!validTypes.includes(address_type))
        {
            return res.status(400).json({
                status: false,
                msg: "only home, work and others are allowed"
            });
        }

        //then insert it
         const { data: address, error } = await supabase.from('addresses').insert({
                uid,
                location_detail: location_detail.trim(),
                address_type,
                location: `SRID=4326;POINT(${lon} ${lat})`
            })
            .select('aid, uid, location_detail, address_type, location')
            .single();

        if (error) {
            throw error;
        }


        return res.status(201).json({
            status: true,
            msg: "address added successfully",
            data: address
        })

    }catch(error)
    {
        next(error);
    }
}


const getAddress=async(req,res,next)=>
{
    try{
        const uid=req.user.uid;

        const {data:useraddress,error:uerr} = await supabase.from('addresses').select('*').eq('uid',uid);
        if(uerr)
        {
            throw uerr;
        }
        if(!useraddress)
        {
            res.json({
                status: true,
                msg: "this user didn't have any register address"
            });
        }

        return res.status(200).json({
            status: true,
            msg: "address retrived successfully",
            data:useraddress
        });

    }catch(error)
    {
        next(error);
    }
}

//geting by aid , used for later versions

const getAddressById = async (req, res, next) => {
    try {
        const uid = req.user.uid;
        const { aid } = req.params;

        const { data: address, error } = await supabase.from('addresses').select('*').eq('aid', aid).eq('uid', uid).maybeSingle();

        if (error) {
            throw error;
        }

        if (!address) {
            return res.status(404).json({
                status: false,
                msg: 'Address not found'
            });
        }

        return res.status(200).json({
            status: true,
            msg: 'Address retrieved successfully',
            data: address
        });

    } catch (error) {
        next(error);
    }
};


const updateAddress = async(req,res,next)=>
{
    try{

        const uid = req.user.uid;
        const {aid}=req.params;

        const allowedFields=[
            'location_detail',
            'latitude',
            'longitude',
            'address_type'
        ];

       

       updateData={};
        for (const field of allowedFields) {
            if (Object.hasOwn(req.body, field)) {
                updateData[field] = req.body[field];
            }
        }

         // Validate address type
        if ('address_type' in updateData) {
            const validTypes = ['home', 'work', 'other'];

            if (!validTypes.includes(updateData.address_type)) {
                return res.status(400).json({
                    status: false,
                    msg: 'Address type must be home, work or other'
                });
            }
        }

        const hasLatitude = 'latitude' in updateData; //eiter true or false
        const hasLongitude = 'longitude' in updateData;

        if (hasLatitude !== hasLongitude) {
            return res.status(400).json({
                status: false,
                msg: 'Provide both latitude and longitude'
            });
        }

        //to update the gps coordinates witht the postgis format
         if (hasLatitude && hasLongitude) {
            const lat = Number(updateData.latitude);
            const lon = Number(updateData.longitude);

            if (
                !Number.isFinite(lat) ||
                !Number.isFinite(lon) ||
                lat < -90 || lat > 90 ||
                lon < -180 || lon > 180
            ) {
                return res.status(400).json({
                    status: false,
                    msg: 'Invalid latitude or longitude'
                });
            }

            updateData.location =
                `SRID=4326;POINT(${lon} ${lat})`;

            delete updateData.latitude;
            delete updateData.longitude;
        }

        const {data:addr,error:aerr} = await supabase.from('addresses').update(updateData).eq('aid',aid).eq('uid',uid).select('*').maybeSingle();
        if(aerr)
        {
            throw aerr;
        }
        if(!addr)
        {
            return res.status(400).json({
                status: false,
                msg: "can't be updated"
            });
        }

        return res.status(200).json({
            status: true,
            msg: "updated successfully",
            data: addr
        })

    }catch(error)
    {
        next(error);
    }
}



const deleteAddress = async (req, res, next) => {
    try {
        const uid = req.user.uid;
        const { aid } = req.params;

        const { data: deletedAddress, error } = await supabase.from('addresses').delete().eq('aid', aid).eq('uid', uid).select('aid').maybeSingle();

        if (error) {
            throw error;
        }

        if (!deletedAddress) {
            return res.status(404).json({
                status: false,
                msg: 'Address not found'
            });
        }

        return res.status(200).json({
            status: true,
            msg: 'Address deleted successfully',
            data: deletedAddress
        });

    } catch (error) {
        next(error);
    }
};

module.exports={addAddress,getAddress,getAddressById,updateAddress,deleteAddress};