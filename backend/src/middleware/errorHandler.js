function errorHandler(err,req,res,next)
{
    console.log(err);
    const error=err.statusCode || 500;
    res.status(error).json({
        success: false,
        msg: `this is internal server error ${err.message}`
    });
}

module.exports = errorHandler;