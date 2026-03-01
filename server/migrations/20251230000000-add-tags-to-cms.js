'use strict';

module.exports = {
  up: async (queryInterface, Sequelize) => {
    const tableDescription = await queryInterface.describeTable('cms_contents');
    
    // Add tags column if it doesn't exist
    if (!tableDescription.tags) {
      await queryInterface.addColumn('cms_contents', 'tags', {
        type: Sequelize.ARRAY(Sequelize.STRING),
        allowNull: true,
      });
    }
  },

  down: async (queryInterface, Sequelize) => {
    await queryInterface.removeColumn('cms_contents', 'tags');
  }
};
