const checkErrorCause = (error, statusCode) => {
    let message = "Something went wrong";
    statusCode = statusCode || 500;

    // Sequelize unique constraint
    if (error.name === "SequelizeUniqueConstraintError") {
        message = error.errors[0]?.message || "Duplicate value exists";
        statusCode = 400;
    }
    // Sequelize validation error
    else if (error.name === "SequelizeValidationError") {
        message = error.errors.map(e => e.message).join(", ") || "Validation error";
        statusCode = 400;
    }
    // Sequelize foreign key error
    else if (error.name === "SequelizeForeignKeyConstraintError") {
        message = "Invalid reference";
        statusCode = 400;
    }
    // JWT errors
    else if (error.name === "JsonWebTokenError") {
        message = "Invalid token";
        statusCode = 401;
    }
    else if (error.name === "TokenExpiredError") {
        message = "Token expired";
        statusCode = 401;
    }
    // Custom errors
    else if (error.statusCode && error.message) {
        message = error.message;
        statusCode = error.statusCode;
    }
    // Fallback: unknown error
    else {
        message = error.message || "Internal server error";
        statusCode = statusCode;
    }

    return { message, statusCode, error };
};

export default checkErrorCause;
