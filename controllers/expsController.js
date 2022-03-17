import mongoose from 'mongoose';
import moment from 'moment';

import Experience from '../models/Experience.js';
import StatusCodes from 'http-status-codes';
import { BadRequestError, NotFoundError } from '../errors/index.js';
import checkPermissions from '../utils/checkPermissions.js';

const createExp = async (req, res) => {
  const { location, startDate, endDate } = req.body;

  if (!location || !startDate || !endDate)
    throw new BadRequestError('Please provide all values');

  req.body.createdBy = req.user.userId;

  const experience = await Experience.create(req.body);
  res.status(StatusCodes.CREATED).json({ experience });
};

const getAllExps = async (req, res) => {
  const { search, sort } = req.query;
  const queryObject = {
    createdBy: req.user.userId,
  };

  if (search) queryObject.position = { $regex: search, $options: 'i' };

  let result = Experience.find(queryObject);

  // chain sort conditions
  if (sort === 'latest') result = result.sort('-createdAt');
  if (sort === 'oldest') result = result.sort('createdAt');
  if (sort === 'a-z') result = result.sort('position');
  if (sort === 'z-a') result = result.sort('-position');

  // pagination setup
  const page = Number(req.query.page) || 1;
  const limit = Number(req.query.limit) || 10;
  const skip = (page - 1) * limit; // if on page 2, you're starting with item 11, which is the first one in the next page
  result = result.skip(skip).limit(limit);

  const experiences = await result;

  const totalExps = await Experience.countDocuments(queryObject);
  const numOfPages = Math.ceil(totalExps / limit);

  res.status(StatusCodes.OK).json({ experiences, totalExps, numOfPages });
};

const getSingleExp = async (req, res) => {
  const { id } = req.params;
  const experience = await Experience.findOne({ _id: id });

  if (!experience) throw new NotFoundError(`No experience with id ${id} found`);

  checkPermissions(req.user, experience.createdBy);

  res.status(StatusCodes.OK).json({ experience });
};

const updateExp = async (req, res) => {
  const { id: expId } = req.params;

  const {
    experienceLocation,
    startDate,
    endDate,
    pictures,
    notablePlaces,
    journalEntry,
  } = req.body;

  if (!experienceLocation || !startDate || !endDate)
    throw new BadRequestError('Please provide all values');

  const experience = await Experience.findOne({ _id: expId });

  if (!experience)
    throw new NotFoundError(`No experience with id ${expId} found`);

  checkPermissions(req.user, experience.createdBy);

  // This approach will not trigger Schema hooks while the alternative approach will
  // const updatedExperience = await Experience.findOneAndUpdate({ _id: expId }, req.body, {
  //   new: true,
  //   runValidators: true,
  // });

  // Alternative Approach
  experience.experienceLocation = experienceLocation;
  experience.startDate = startDate;
  experience.endDate = endDate;
  experience.pictures = pictures;
  experience.notablePlaces = notablePlaces;
  experience.journaljournalEntry = journalEntry;

  await experience.save();
  res.status(StatusCodes.OK).json({ experience });

  // res.status(StatusCodes.OK).json(updatedExperience);
};

const deleteExp = async (req, res) => {
  const { id } = req.params;
  const experience = await Experience.findOne({ _id: id });
  if (!experience) throw new NotFoundError(`No experience with id ${id} found`);
  checkPermissions(req.user, experience.createdBy);

  await experience.remove();
  res.status(StatusCodes.OK).json({ msg: 'Success! Experience removed' });
};

const showStats = async (req, res) => {
  res.send('show stats');
};

export { createExp, getAllExps, getSingleExp, deleteExp, updateExp, showStats };
