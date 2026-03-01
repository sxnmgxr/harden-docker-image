const { Op } = require("sequelize");
const { postgres } = require("../../config/db/postgres/connectPostgres");
const PopularDestination = require("../../models/popularDestination.model");
const { sanitizeHTML } = require("../utils/sanitize");
const { generateUniqueSlug } = require("../utils/slugGenerator");


// CREATE
async function createPopularDestinationService(data) {
  const transaction = await postgres.transaction();
  try {
    const sanitizedData = {
      ...data,
      description: sanitizeHTML(data.description),
    };

    const { ...destinationData } = sanitizedData;

    // Generate slug from name if not provided
    if (!destinationData.slug && destinationData.name) {
      destinationData.slug = await generateUniqueSlug(
        destinationData.name,
        PopularDestination
      );
    }

    // Fix image formatting
    if (destinationData.image) {
      if (typeof destinationData.image === "string") {
        destinationData.image = [destinationData.image];
      } else if (Array.isArray(destinationData.image)) {
        destinationData.image = destinationData.image.filter(
          (img) => img && img.trim() !== ""
        );
      } else {
        destinationData.image = [];
      }
    }

    // Sanitize itinerary
    if (destinationData.itinerary && Array.isArray(destinationData.itinerary)) {
      destinationData.itinerary = destinationData.itinerary.map((item) => ({
        ...item,
        description: sanitizeHTML(item.description),
      }));
    }

    if (!destinationData.name || !destinationData.image.length) {
      throw new Error("Name and at least one image are required");
    }

    if (destinationData.description.length > 100000) {
      throw new Error("Description is too long");
    }

    const destination = await PopularDestination.create(destinationData, {
      transaction,
    });

    await transaction.commit();
    return destination;
  } catch (error) {
    await transaction.rollback();
    console.error("Error creating destination:", error);

    throw new Error(error.message || "Failed to create destination");
  }
}



// GET ALL
const getPopularDestinationsService = async () => {
  try {
    const destinations = await PopularDestination.findAll();
    return destinations;
  } catch (error) {
    console.error("Error fetching destinations:", error);
    throw new Error("Failed to fetch destinations");
  }
};



// GET BY NAME
const getPopularDestinationByNameService = async (name) => {
  try {
    const destinations = await PopularDestination.findAll({
      where: {
        name: { [Op.iLike]: `%${name}%` },
      },
    });

    return destinations;
  } catch (error) {
    console.error("Error fetching destination:", error);
    throw new Error("Failed to fetch destination");
  }
};



// UPDATE
async function updatePopularDestinationService(id, data) {
  const transaction = await postgres.transaction();
  try {
    const sanitizedData = {
      ...data,
      description: data.description
        ? sanitizeHTML(data.description)
        : undefined,
    };

    const { ...destinationData } = sanitizedData;

    // Regenerate slug if name changed and slug not explicitly provided
    if (destinationData.name) {
      const existing = await PopularDestination.findByPk(id);
      if (!destinationData.slug || 
          (existing && existing.name !== destinationData.name)) {
        destinationData.slug = await generateUniqueSlug(
          destinationData.name,
          PopularDestination,
          id
        );
      }
    }

    // Fix image formatting
    if (destinationData.image !== undefined) {
      if (typeof destinationData.image === "string") {
        destinationData.image = [destinationData.image];
      } else if (Array.isArray(destinationData.image)) {
        destinationData.image = destinationData.image.filter(
          (img) => img && img.trim() !== ""
        );
      } else {
        destinationData.image = [];
      }
    }

    // Sanitize itinerary
    if (destinationData.itinerary && Array.isArray(destinationData.itinerary)) {
      destinationData.itinerary = destinationData.itinerary.map((item) => ({
        ...item,
        description: item.description ? sanitizeHTML(item.description) : "",
      }));
    }

    const [updatedRows] = await PopularDestination.update(destinationData, {
      where: { id },
      transaction,
    });

    if (updatedRows === 0) {
      throw new Error("Popular destination not found or no changes made");
    }

    await transaction.commit();

    const updatedDestination = await PopularDestination.findByPk(id);

    return updatedDestination;
  } catch (error) {
    await transaction.rollback();
    console.error("Error updating destination:", error);

    throw new Error(error.message || "Failed to update destination");
  }
}



// DELETE
async function deletePopularDestinationService(id) {
  try {
    const deletedRows = await PopularDestination.destroy({ where: { id } });

    if (deletedRows === 0) {
      throw new Error("Popular destination not found");
    }

    return { message: "Popular destination deleted successfully" };
  } catch (error) {
    throw new Error(error.message);
  }
}



// SEARCH
async function searchPopularDestinationService(query) {
  try {
    const destinations = await PopularDestination.findAll({
      where: {
        name: { [Op.iLike]: `%${query}%` },
      },
    });

    return destinations;
  } catch (error) {
    throw new Error(error.message);
  }
}


module.exports = {
  createPopularDestinationService,
  getPopularDestinationsService,
  getPopularDestinationByNameService,
  updatePopularDestinationService,
  deletePopularDestinationService,
  searchPopularDestinationService,
};
