"use strict";

module.exports = {
  up: async (queryInterface, Sequelize) => {
    await queryInterface.createTable("PopularDestinations", {
      id: {
        allowNull: false,
        autoIncrement: true,
        primaryKey: true,
        type: Sequelize.INTEGER,
      },
      name: {
        type: Sequelize.STRING,
        allowNull: false,
        unique: true, // As per your model, name is unique
      },
      image: {
        type: Sequelize.ARRAY(Sequelize.STRING), // Defined as an array of strings
        allowNull: false,
        defaultValue: [], // Default to an empty array
      },
      description: {
        type: Sequelize.TEXT, // Using TEXT for potentially longer descriptions
        allowNull: false,
      },
      itinerary: {
        type: Sequelize.JSON, // Defined as JSON type
        allowNull: true,
      },
      location: {
        type: Sequelize.STRING,
        allowNull: true,
      },
      pricing: {
        type: Sequelize.STRING, // Defined as STRING
        allowNull: true,
      },
      createdAt: {
        allowNull: false,
        type: Sequelize.DATE,
      },
      updatedAt: {
        allowNull: false,
        type: Sequelize.DATE,
      },
    });
  },

  down: async (queryInterface, Sequelize) => {
    await queryInterface.dropTable("PopularDestinations");
  },
};
