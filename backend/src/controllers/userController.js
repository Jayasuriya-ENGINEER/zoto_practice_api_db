const bcrypt = require('bcrypt');
const supabase=require('../config/supabase');
const jwt = require('jsonwebtoken');

//a function for reg the users
const registerUser=async(req,res,next)=>{

    try{
    const {name,ph,password,role} = req.body;

    //check all are filled
    if(!name || !ph || !password || !role)
    {
        console.log('please enter the details correctly');
       return res.json({
            status:false,
            msg: 'please enter name, ph , password , role'
        });
    }

    //for name alone
    if(typeof name != 'string' || !name.trim())
    {
        console.log('enter your name');
       return res.json({
            status:false,
            msg: 'please enter the name correctly'
        });
    }

    if( typeof ph !== 'string' || !/^\+?[1-9]\d{9,14}$/.test(ph) )
    {
        return res.json({
            status:false,
            msg: 'give a valid phone number'
        });
    }

    if(typeof password!='string' || password.length<8)
    {
        return res.json(
            {
                status:false,
                msg: 'enter a valid password greated that length 8'
            }
        );
    }

    const allowed_role=['raider','consumer','restaurant','admin'];
    if(!allowed_role.includes(role))
    {
        return res.json({
            status:false,
            msg: 'role not in category'
        })
    }


    //after all check need to hash the password
    const hashedPassword=await bcrypt.hash(password,12);

    //pack them up
    const userdata={
        'name': name.trim(),
        ph,
        'password_hash': hashedPassword,
        role,
        'raider_available': role === 'raider' ? false : null

    }

    //then insert into the db and create the user
    const {data,error}= await supabase.from('users').insert(userdata).select('uid , name, ph, role, raider_available, created_at').single();
    
    if(error)
        {
            if(error.code == '23505')
                {
                    return res.json({
                        status:false,
                        msg: 'this user is already registered'
                    });
                }
                
                throw error;
            }

    if(data.role === 'consumer')
 {
     const walletdata={
        uid: data.uid,
        balance: 1500
    }
            
    const {data:wallet,error:werr}=await supabase.from('wallets').insert(walletdata).select('wid,uid,balance').single();
    if(werr)
    {
        throw werr;
    }

 }

 if(data.role === 'restaurant' || data.role === 'raider')
 {
    const walletdata={
        uid: data.uid,
        balance: 0
    }
            
    const {data:wallet,error:werr}=await supabase.from('wallets').insert(walletdata).select('wid,uid,balance').single();
    if(werr)
    {
        throw werr;
    }
 }

    //else user created successfully
    res.status(201).json({
        status: true,
        msg: 'user created successfully',
        user:data,
        wallet:wallet
    });

}
catch(error)
{
    next(error);
}}



//==========================================================================================================================

const loginUser= async(req,res,next)=>{

try{
    const {ph,password}=req.body;

    if(typeof ph !=='string' || typeof password !== 'string' || !ph || !password)
    {
        console.log('enter the name and phone');
        return res.json({
            status: false,
            msg: 'must be fill the username and phone number'
        });
    }

    //after need to select the user
    const{data:user , error}= await supabase.from('users').select('uid,name,password_hash,ph,role,raider_available,created_at').eq('ph',ph.trim()).maybeSingle();
    //may be single is that we can either get the null or may be a single one

    
    if(error)
        {
            throw error;
        }
        
        if(!user)
            {
                return res.status(401).json({
                    status:false,
                    msg: 'user not found'
                });
            }
            //user not found , because no phone number is matching


            //if he is the restaurant owner , then we need to retrun the rid
            let rest_data=null;
            if(user.role === 'restaurant')
            {
                const {data:rest,error}= await supabase.from('restaurants').select('rid').eq('uid',user.uid).maybeSingle();
                if(error)
                {
                    throw error;
                }

                rest_data=rest;
            }
            
            //now match the password
            const passwordmatch= await bcrypt.compare(password,user.password_hash);
            
    if(!passwordmatch){
        console.log('wrong password');
        return res.json({
            status: false,
            msg: 'password not match'
        });
    }



    //to generate the JWT TOKENS

    const token = jwt.sign(
    {
        uid: user.uid,
        role: user.role
    },
    process.env.JWT_SECRET,
    {
        expiresIn: process.env.JWT_EXPIRES_IN || '1h'
    }
);

    //now password check is done, just return the user data
    const {password_hash, ...userdata }=user;

    res.status(200).json({
        status: true,
        msg: 'successfully loged in',
        token: token,
        data:userdata,
        restaurant_data: rest_data
    });

}

catch(error){
    next(error);
} 
}

module.exports = {registerUser,loginUser};
