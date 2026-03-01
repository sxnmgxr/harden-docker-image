'use strict';

module.exports = {
  up: async (queryInterface, Sequelize) => {
    // Add slug column to PopularDestinations table
    await queryInterface.addColumn('PopularDestinations', 'slug', {
      type: Sequelize.STRING,
      allowNull: true,
      unique: true
    });

    // Generate slugs for existing records
    const { QueryTypes } = require('sequelize');
    const slugify = require('slugify');
    
    const destinations = await queryInterface.sequelize.query(
      'SELECT id, name FROM "PopularDestinations"',
      { type: QueryTypes.SELECT }
    );

    for (const dest of destinations) {
      const slug = slugify(dest.name, {
        lower: true,
        strict: true,
        replacement: '-'
      });
      
      await queryInterface.sequelize.query(
        'UPDATE "PopularDestinations" SET slug = ? WHERE id = ?',
        { replacements: [slug, dest.id] }
      );
    }
  },

  down: async (queryInterface, Sequelize) => {
    await queryInterface.removeColumn('PopularDestinations', 'slug');
  }
};
