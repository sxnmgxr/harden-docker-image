'use strict';

module.exports = {
  up: async (queryInterface, Sequelize) => {
    // Check if columns exist before adding
    const tableDescription = await queryInterface.describeTable('cms_contents');
    
    // Add categoryId if it doesn't exist
    if (!tableDescription.categoryId) {
      await queryInterface.addColumn('cms_contents', 'categoryId', {
        type: Sequelize.STRING,
        allowNull: true,
      });
    }
    
    // Add slug if it doesn't exist
    if (!tableDescription.slug) {
      await queryInterface.addColumn('cms_contents', 'slug', {
        type: Sequelize.STRING,
        allowNull: true,
        unique: true,
      });
    }
  },

  down: async (queryInterface, Sequelize) => {
    // Remove columns in reverse order
    await queryInterface.removeColumn('cms_contents', 'slug');
    await queryInterface.removeColumn('cms_contents', 'categoryId');
  }
};
