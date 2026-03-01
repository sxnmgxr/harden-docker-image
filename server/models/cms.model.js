const { Model, DataTypes } = require("sequelize");
const { postgres } = require("../config/db/postgres/connectPostgres");

class CmsContent extends Model {}

CmsContent.init(
    {
      id: {
        type: DataTypes.UUID,
        defaultValue: DataTypes.UUIDV4,
        primaryKey: true,
      },
      section: {
        type: DataTypes.STRING,
        allowNull: false,
      },
      content: {
        type: DataTypes.JSON,
        allowNull: true,
      },
      status: {
        type: DataTypes.BOOLEAN,
        allowNull: false,
        defaultValue: true,
      },
      categoryId: {
        type: DataTypes.STRING,
        allowNull: true,
      },
      slug: {
        type: DataTypes.STRING,
        allowNull: true,
        unique: true,
      },
      subtitle: {
        type: DataTypes.STRING,
        allowNull: true,
      },
      tags:{
        type: DataTypes.ARRAY(DataTypes.STRING),
        allowNull: true,
      }
    },
  {
    sequelize: postgres,
    modelName: "CmsContent",
    tableName: "cms_contents",
    timestamps: true,
  }
);

module.exports = CmsContent;
