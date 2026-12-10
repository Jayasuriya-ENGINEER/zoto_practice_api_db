function notFound(req,res,next)
{
    const statuscode=404;

    res.status(statuscode).json({
        status:'failed',
        msg:'this path is not found 404!'
    });
    console.log('this path is not found');
}

module.exports = notFound;