const getHealth = (req, res) => {
    return res.status(200).json({
        success: true,
        message: "Nexora backend is running",
        environment: process.env.NODE_ENV,
        timestamp: new Date().toISOString()
    });
};

module.exports = {
    getHealth
};
