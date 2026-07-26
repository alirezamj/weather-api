const errorHandler = (err, req , res , next) => {
    console.error('Error:', err);

    //If our service threw a structured error
    if (err.status) {
        return res.status(err.status).json({
            error: err.status || 'an error ocurred',
            timestamp: new Date().toISOString()
        });
    }

    //for unhandled/internal errors
    return res.status(500).json({
        error: 'Internal server error',
        message: err.message || 'Something went wrong',
        timestamp: new Date().toISOString(),
    });
};

export default errorHandler;