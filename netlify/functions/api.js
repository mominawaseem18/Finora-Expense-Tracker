require("dotenv").config({
  path: require("path").resolve(process.cwd(), "backend/.env"),
});

const serverless = require("serverless-http");
const { app, connectDB } = require("../../backend/app");

const handler = serverless(app);

exports.handler = async (event, context) => {
  context.callbackWaitsForEmptyEventLoop = false;

  await connectDB();

  return handler(event, context);
};
