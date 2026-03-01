'use strict';

module.exports = {
  up: async (queryInterface, Sequelize) => {
    await queryInterface.removeConstraint('ContactForms', 'ContactForms_email_key');
  },

  down: async (queryInterface, Sequelize) => {
    await queryInterface.addConstraint('ContactForms', {
      fields: ['email'],
      name: 'ContactForms_email_key'
    });
  }
};
