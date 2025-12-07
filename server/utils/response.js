import checkErrorCause from "./checkError.js";

const sendResponse = (res, data, statusCode = 200) => {
    const jsonData = {
        success: "true",
        ...data,
    };

    return res.status(statusCode).json(jsonData);
};

const sendErrorResponse = (res, err, status) => {
    // check cause of error:
    const { message, statusCode, error } = checkErrorCause(err, status);

    const jsonData = {
        success: "false",
        message,
        // error
    };

    return res.status(statusCode).json(jsonData);
};

export { sendResponse, sendErrorResponse };
