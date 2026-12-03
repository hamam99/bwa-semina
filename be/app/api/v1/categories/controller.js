const Categories = require('./model')
const mongoose = require('mongoose')
const create = async (req, res, next) => {
  try {
    const { name } = req.body;
    const result = await Categories.create({
      name
    })

    res.status(201).json({
      data: result
    })
  } catch (err) {
    next(err)
  }
}

const index = async (req, res, next) => {
  try {
    const result = await Categories.find({})

    res.status(200).json({
      data: result
    })
  } catch (err) {
    next(err)
  }
}

const find = async (req, res, next) => {
  try {
    const { id } = req.params

    const isIdValid = mongoose.isValidObjectId(id)
    if (!isIdValid) {
      return res.status(400).json({
        message:"ID not valid"
      })
    }

    const result = await Categories.findOne({_id: id})
    if (!result) {
      return res.status(400).json({
        message:"Data not found"
      })
    }
    res.status(200).json({
      data: result
    })
  } catch (err) {
    next(err)
  }
}


const update = async (req, res, next) => {
  try {
    const { id } = req.params
    const { name} = req.body

    const isIdValid = mongoose.isValidObjectId(id)
    if (!isIdValid) {
      return res.status(400).json({
        message:"ID not valid"
      })
    }

    if (!name) {
      return res.status(400).json({
        message:"Name is empty"
      })
    }


    const isDataAvailable = await Categories.findOne({_id: id})
    if (!isDataAvailable) {
      return res.status(400).json({
        message:"Data not found"
      })
    }

    const result = await Categories.findByIdAndUpdate(
      id,
      { $set: { name: name } },
      { new: true, runValidators: true }
    );

    if (!result) {
      return res.status(400).json({
        message:"Data not found"
      })
    }

    res.status(200).json({
      data: result
    })
  } catch (err) {
    next(err)
  }
}


module.exports = {
  create,
  index,
  find,
  update
}
