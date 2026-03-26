const logger = (req, res, next) => {
  const start = Date.now();

  // This runs AFTER the response is sent back to the user
  res.on("finish", () => {
    const date = new Date().toISOString();
    const duration = Date.now() - start;
    console.log(
      `${req.method} ${req.originalUrl} ${res.statusCode}  - ${duration}ms - ${date}`,
    );
  });

  next();
};
module.exports = logger;

/* const date = new Date().toISOString(); */
