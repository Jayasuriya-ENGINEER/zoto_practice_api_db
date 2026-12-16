const authorizeRoles = (...allowedRoles)=>
{
    return(req,res,next)=>
    {
        if(!req.user)
        {
            //means no user is selected , so auth required for this
            return res.status(401).json({
                status: false,
                msg: "require a authentication first"
            });
        }

        if(!allowedRoles.includes(req.user.role))
        {
            return res.status(403).json({
                status: true,
                msg: "you are not allowed to access this"
            });
        }
        //or else he can modify
        next();
    };
};

module.exports=authorizeRoles;