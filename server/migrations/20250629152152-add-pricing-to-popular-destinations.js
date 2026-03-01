"use strict";

/** @type {import('sequelize-cli').Migration} */
module.exports = {
  async up(queryInterface, Sequelize) {
    // Check if column exists before adding
    const tableDescription = await queryInterface.describeTable('PopularDestinations');
    
    if (!tableDescription.pricing) {
      await queryInterface.addColumn("PopularDestinations", "pricing", {
        type: Sequelize.STRING,
        allowNull: true,
      });
    }
  },

  async down(queryInterface, Sequelize) {
    await queryInterface.removeColumn("PopularDestinations", "pricing");
  },
};
