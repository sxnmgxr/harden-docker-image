const Joi = require("joi");

const popularDestinationSchema = Joi.object({
  name: Joi.string().required(),
  image: Joi.alternatives()
    .try(
      Joi.string().uri(), // Support single image string for backward compatibility
      Joi.array().items(Joi.string().uri()).min(1) // Support array of image URLs
    )
    .required(),
  description: Joi.string().required(),
  pricing: Joi.string().optional(),
  vehiclePrices: Joi.array()
    .items(
      Joi.object({
        vehicleId: Joi.string().uuid().required(),
        price: Joi.number().required(),
      })
    )
    .optional(),
  itinerary: Joi.array()
    .items(
      Joi.object({
        day: Joi.number().integer().min(1).required(),
        title: Joi.string().required(),
        description: Joi.string().required(),
      })
    )
    .optional(),
  location: Joi.string().allow(null, "").optional(),
});

const validatePopularDestination = (req, res, next) => {
  const { error } = popularDestinationSchema.validate(req.body);
  if (error) {
    let errorMessage = error.details[0].message;

    // Fix array indexing to be 1-based for user-friendly error messages
    if (errorMessage.includes("itinerary[") && errorMessage.includes("]")) {
      errorMessage = errorMessage.replace(
        /itinerary\[(\d+)\]/g,
        (match, index) => {
          const userFriendlyIndex = parseInt(index) + 1;
          return `itinerary[${userFriendlyIndex}]`;
        }
      );
    }

    return res.status(400).json({ message: errorMessage });
  }
  next();
};

module.exports = validatePopularDestination;
