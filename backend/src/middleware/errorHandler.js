function errorHandler(err,req,res,next)
{
    console.log(err);
    const error=err.statusCode || 500;
    res.status(error).json({
        success:'true',
        msg: 'this is internal server error ${error}'
    });
}

module.exports = errorHandler;