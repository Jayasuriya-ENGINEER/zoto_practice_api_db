const supabase = require('../config/supabase');

/** 
const addProducts= async(req,res,next)=>
{
    try{
        //get the rsid,category, name, price, description,avail
        const{rs_id,category,name,price,description,avail}= req.body;
        const {uid,role}=req.user;

        //just extracting the user id that is res_id from the restaurant table
        const {data:rdata,error:rerr}= await supabase.from('restaurant').select('rid,uid').eq('rid',rs_id).maybeSingle();

        if(!rs_id || !category || !name || !description)
        {
            return res.json({
                status: false,
                msg: "properly give the cate , name , description and rsid"
            });
        }

        const pr=Number(price);
        const av=Number(avail);

        if(pr<=0 || av<=0)
        {
            return res.json({
                status: false,
                msg: "price and availability must be non negative"
            });
        }

        //to check if the restaurant exist or not
        const {data:chkrest,error:chkerr} = await supabase .from('restaurants').select('rid').eq('rid',rs_id).maybeSingle();

        if(chkerr)
        {
            throw chkerr;
        }

        if(!chkrest)
        {
            return res.json({
                status: false,
                msg: "no restaurant will exist under this id"
            });
        }

        

        //now insert it
        const {data:prdata,error:prerr} = await supabase .from('products').insert({rs_id,category,name,price:pr,description,availability:av}).select('*').single();
        if(prerr)
        {
            throw prerr;
        }

        return res.status(201).json({
            status: true,
            msg: "product successfully created",
            prdata
        });       
    }
    catch(error)
    {
        next(error);
    }
} **/

const addProducts= async(req,res,next)=>
{
    try{
        const{rs_id,category,name,price,description,availability}=req.body;

        const{uid,role}=req.user;

        if(!rs_id || !category || !name || !price || !description || !availability)
        {
            return res.json({
                status:true,
                msg: "must provide one valid details to update, it has rs_id,category,name,price,description,availability"
            });
        }

        const price_prod =Number(price);
        const avail =Number(availability);

        //check if role is not an admin and also not a restaurant owner
        if(role!=='admin')
        {
            //ok , he is not an admin, to check wherater he is an owner or not
            const{data:restdata,error:resterr}= await supabase.from('restaurants').select('*').eq('rid',rs_id).eq('uid',uid).maybeSingle();
            if(resterr)
            {
                throw resterr;
            }
            if(!restdata)
            {
                //then it means , no hotel
                return res.json({
                    status:true,
                    msg: "there is no restaurant is under your credentials, either you logged with another restaurant"
                });
            }
        }
            //means he may be a owner or admin
            //so need to add product in the product table
            const{data:productadd,error:adderr}=await supabase.from('products').insert({rs_id,category,name,price: price_prod,description,availability: avail}).select('*').single();
            if(adderr)
            {
                return res.json({
                    status:true,
                    msg:"product error"
                });
            }

            //orelse it is created
            return res.status(200).json({
                status:true,
                msg: "product is updated successfully",
                productadd
            });
        
}catch(error)
{
    next(error);
}

}

const getRestaurantProducts=async(req,res , next)=>
{
    try{
        const {rs_id}=req.params;

        if(!rs_id)
        {
            return res.status(400).json({
                status: false,
                msg: "please give a valid rs_id format"
            });
        }

        const {data,error}=await supabase.from('products').select('*').eq('rs_id',rs_id).order('price',{ascending:true});
        if(error)
        {
            throw error;
        }

        if(!data)
        {
            return res.status(404).json({
                status: false,
                msg: "user doesn't exist"
            });
        }

        return res.status(200).json({
            status:true,
            count: data.length,
            data
        });


    }catch(error)
    {
        next(error);
    }
}

const getProductbyId= async(req , res , next)=>
{
    try
    {
        const {pid}=req.params;
        if(!pid)
        {
            return res.json({
                status:true,
                msg: "internal error breach, the product not found"
            });
        }

        const {data,error}=await supabase.from('products').select('*').eq('pid',pid).single(); //cuz each has one uniqe id
        if(error)
        {
            throw error;
        }

        return res.status(200).json({
            status:true,
            msg:"retrived successfully",
            data
        });


    }catch(error)
    {
        next(error);
    }
}

//this is for searching for a food irrespective of restaurant
const getproductbyName= async(req,res,next)=>
{
    try{
        const {name}= req.query;
        const nm=(name || '').trim();
        if(!nm)
        {
            return res.status(400).json({
                status: false,
                msg: "must provide a valid food name to search"
            });
        }

        const{data,error} = await supabase.from('products').select('*').ilike('name', `%${nm}%`).limit(50);
        if(error)
        {
            throw error;
        }

        return res.status(200).json(
            {
               status: true,
               msg: data.length 
               ? "product retrived successfully" 
               : "no matching product",
               count: data.length,
               data
            }
        );

    }catch(error)
    {
        next(error);
    }
}


//for product update

const updateProduct = async (req, res, next) => {
    try {
        const { pid } = req.params;
        const { uid, role } = req.user;
        const allowedFields = [
            'name',
            'category',
            'price',
            'description',
            'availability'
        ];

        const updateData = {};

        for (const field of allowedFields) {
            //hasown is an function to check wheather it is in the given or not and result either true or false
            if (Object.hasOwn(req.body, field)) {
                updateData[field] = req.body[field];
            }
        }
        if (Object.keys(updateData).length === 0) {
            return res.status(400).json({
                status: false,
                msg: 'Provide at least one valid field to update'
            });
        }
        if (
            'name' in updateData &&
            (typeof updateData.name !== 'string' ||
             !updateData.name.trim())
        ) {
            return res.status(400).json({
                status: false,
                msg: 'Product name cannot be empty'
            });
        }

        if ('name' in updateData) {
            updateData.name = updateData.name.trim();
        }

        if ('price' in updateData) {
            const price = Number(updateData.price);
            updateData.price = price;
        }

        if ('availability' in updateData) {
            const stock = Number(updateData.availability);
            updateData.availability = stock;
        }

        // 3. Find the product
        const { data: product, error: productError } = await supabase.from('products').select('rs_id').eq('pid',pid).maybeSingle();
        if (productError) throw productError;
        if (!product) {
            return res.status(404).json({
                status: false,
                msg: 'Product not found'
            });
        }

        if (role !== 'admin') {
            //if not an admin then must be the restaurant owner
            const { data: restaurant, error: restaurantError } =
                await supabase.from('restaurants').select('rid').eq('uid', uid).maybeSingle();

            if (restaurantError) throw restaurantError;

            if (!restaurant || restaurant.rid !== product.rs_id) {
                //for a rid there is no product id means , you don't have that product to edit
                return res.status(403).json({
                    status: false,
                    msg: 'You cannot modify another restaurant product'
                });
            }
        }

        //update the product here

        const { data, error } = await supabase.from('products').update(updateData).eq('pid', pid).select().single();

        if (error) throw error;

        return res.status(200).json({
            status: true,
            msg: 'Product updated successfully',
            data
        });

    } catch (error) {
        next(error);
    }
};

module.exports= {addProducts,getRestaurantProducts,getProductbyId,getproductbyName,updateProduct};