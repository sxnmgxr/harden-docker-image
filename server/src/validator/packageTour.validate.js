const Joi = require("joi");

const PackageTour = Joi.object({
  package: Joi.object({
    id: Joi.number().integer(),
    title: Joi.string().min(5).max(100).required(),
    descriptions: Joi.string().min(100).required(),
    duration: Joi.string().min(1).max(50).required(),
    tour_type: Joi.string().min(3).max(50).required(),
    rating: Joi.string().min(3).max(50).required(),
    categoryId: Joi.number().integer().required(),
    mainImage: Joi.string().uri().required(),
    review: Joi.array()
      .items({
        id: Joi.number().integer(),
        guestName: Joi.string().min(3).max(100).required(),
        country: Joi.string().min(2).max(100).required(),
        travelDate: Joi.date().required(),
        tourTitle: Joi.string().min(5).required(),
        title: Joi.string().min(5).max(200).required(),
        reviewText: Joi.string().min(10).required(),
        rating: Joi.number().min(1).max(5).required(),
      })
      .optional(),
    itinerary: Joi.array().items(
      Joi.object({
        day: Joi.number().integer().min(1).required(),
        title: Joi.string().min(5).max(100).optional(),
        activities: Joi.array()
          .items(Joi.string().min(5).max(500))
          .min(1)
          .required(),
        richText: Joi.string().min(20).optional(),
        image: Joi.string().uri().optional(),
      })
    ),
    imageGallary: Joi.array().items(
      Joi.alternatives().try(
        Joi.string().uri(),
        Joi.object({
          url: Joi.string().uri().required(),
          title: Joi.string().max(200).optional(),
          altText: Joi.string().max(200).optional(),
          order: Joi.number().integer().min(0).optional(),
        })
      )
    ),
    highlights: Joi.array().items(Joi.string().min(5)),
    faq: Joi.array().items(
      Joi.object({
        question: Joi.string().min(10).required(),
        answer: Joi.string().min(10).required(),
      })
    ),
    extra_activities: Joi.array().items(Joi.string().min(5)),
    suitable_for: Joi.array().items(Joi.string().min(5)),
    cost_inclusions: Joi.object({
      permits: Joi.array().items(Joi.string().min(2)),
      services: Joi.array().items(Joi.string().min(2)),
    }),
    why_travel_with_us: Joi.array().items(Joi.string().min(5)),
    cost_exclusions: Joi.array().items(Joi.string().min(2)),
    cost: Joi.string().min(2).required(),
    tags: Joi.array().items(Joi.string().min(2)),
    slug: Joi.string().optional(),
    showFaqs: Joi.boolean().optional(),
    showBookingForm: Joi.boolean().optional(),
    customSections: Joi.array()
      .items(
        Joi.object({
          id: Joi.number().optional(),
          title: Joi.string().min(3).max(200).required(),
          type: Joi.string().valid("list", "paragraph").required(),
          content: Joi.array().items(Joi.string().min(1)).min(1).required(),
        })
      )
      .optional(),
  }).required(),
}).unknown(true);

const validatePckageTour = (req, res, next) => {
  const { error } = PackageTour.validate(req.body);
  if (error) {
    return res.status(400).json({ message: error.details[0].message });
  }
  next();
};

module.exports = validatePckageTour;
