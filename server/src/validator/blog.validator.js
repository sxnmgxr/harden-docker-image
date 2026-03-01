const Joi = require("joi");


const blogSchema = Joi.object({
  mainTitle: Joi.string().min(3).max(255).required(),
  slug: Joi.string().min(3).max(255).required(),
  description: Joi.string().min(10).required(),
  coverImage: Joi.string().uri().required(),
  date: Joi.string().required(),
  blogContant: Joi.string().min(20).required(),
  tags: Joi.array().items(Joi.string()).optional(),
})

const validateBlog = (req, res, next) => {
  const { error } = blogSchema.validate(req.body);
  if (error) {
    return res.status(400).json({ message: error.details[0].message });
  }
  next();
};

module.exports = { blogSchema, validateBlog };
