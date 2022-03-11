import Experience from '../models/Experience.js';
import StatusCodes from 'http-status-codes';
import { BadRequestError, UnauthenticatedError } from '../errors/index.js';

const createExp = async (req, res) => {
  const { location, startDate, endDate } = req.body;

  if (!location || !startDate || !endDate)
    throw new BadRequestError('Please provide all values');

  req.body.createdBy = req.user.userId;

  const experience = await Experience.create(req.body);
  res.status(StatusCodes.CREATED).json({ experience });
};

const deleteExp = async (req, res) => {
  res.send('delete exp');
};

const getAllExps = async (req, res) => {
  res.send('get all exps');
};

const updateExp = async (req, res) => {
  res.send('create exp');
};

const showStats = async (req, res) => {
  res.send('show stats');
};

export { createExp, deleteExp, getAllExps, updateExp, showStats };
