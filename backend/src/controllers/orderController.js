const supabase = require('../config/supabase')

const createOrder=async(req , res , next)=>
{
     /** try{
        const uid=req.user.uid;
       //this uid is taken from the auth and authoriz process

       const {aid,product}=req.body; //as this contains product pid and quantity
       //this product looks like an array of ={[pid,quantity],[....],...}

       //extract the rid and check the availability from the product table
       const available_item={rid,price,...}
       const not_available_item={rid,price,...}
       const less_balance_item={}

       //wallet trans , 
       //extract the from and to wallet id 
       const from_id= //take from wallet table with uid
       const to_id = //take from wallet table with rid

       for(adding product amount)
       {
        //check availability like 
        total_price={take from availabe_item * quantity}
        if(total_price + delivery_fee<=from_id.wallet_id)
        {
            //proceed to transmit 
            // activate RPC to reduce the stock count
            // do transaction from wallet table
            //record that amount in the wallet_trans
            //total_bill+=total_price+delivery_fee
        }

        else
        {
            //just put it in the less_balance_item 
        }
       }

       //then register like in the delivery or order table respectively 
       //then return the available bill amount and things all ....

       

    }catch(error)
    {
        next(error);
    }**/
}