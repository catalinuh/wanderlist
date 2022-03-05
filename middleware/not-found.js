import StatusCodes from 'http-status-codes';

const { NOT_FOUND } = StatusCodes;

const notFoundMiddleware = (req, res) =>
  res.status(NOT_FOUND).send('Route does not exist');

export default notFoundMiddleware;
