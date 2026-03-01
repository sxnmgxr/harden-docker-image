const CmsContent = require("../../models/cms.model");
const { Op } = require("sequelize");

exports.createCMSSection = async (req, res,next) =>  {
  try {
    let cmsData = req.body;
    cmsData= { ...cmsData, slug: cmsData.section.toLowerCase().replace(/\s+/g, '-') };
    
    // Check if section already exists
    const existing = await CmsContent.findOne({ where: { section: cmsData.section } });
    if (existing) {
      return res.status(400).json({
        success: false,
        message: `CMS section "${cmsData.section}" already exists. Use PUT to update it.`
      });
    }
    
    const section = await CmsContent.create(cmsData);
    res.status(201).json({
      success: true,
      data: section,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
}

exports.getCMSBySection = async (req, res,next) => {
  try {
    const section = req.params.section;
    const cmsContent = await CmsContent.findOne({ where: { section } });
    if (!cmsContent) {
      return res.status(404).json({ 
        success: false,
        message: "CMS section not found" 
      });
    }
    res.status(200).json({
      success: true,
      data: cmsContent,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  } 
}

exports.getAllCMSSections = async (req, res, next) => {
  try {
    const cmsSections = await CmsContent.findAll();
    res.status(200).json({
      success: true,
      data: cmsSections,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
}

exports.updateCMSSection = async (req, res,next) => {
  try {
    const section = req.params.section;
    const updateData = req.body;
    const [updated] = await CmsContent.update(updateData, {
      where: { section },
    });
    if (updated) {
      const updatedCMS = await CmsContent.findOne({ where: { section } });
      res.status(200).json({
        success: true,
        data: updatedCMS,
      });
    } else {
      res.status(404).json({
        success: false,
        message: "CMS section not found",
      });
    }
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
}

exports.deleteCMSSection = async (req, res,next) => {
  try {
    const section = req.params.section;
    const deleted = await CmsContent.destroy({ where: { section } });
    if (deleted) {
      res.status(200).json({  
        success: true,
        message: "CMS section deleted successfully" 
      });
    } else {
      res.status(404).json({
        success: false,
        message: "CMS section not found",
      });
    }
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
}

exports.getAllCMSByCategoryId = async(req,res)=>{
  try {
    const categoryId = req.params.categoryId;
    const cmsSections = await CmsContent.findAll({
      where: {categoryId},
      attributes: ['section', 'slug']
    });
    res.status(200).json({
      success: true,
      data: cmsSections,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
}

exports.getCmsByTags = async (req,res) =>{
  try {
    const tags = req.query.tags;
    
    // Convert to array if it's a single tag string
    const tagArray = Array.isArray(tags) ? tags : [tags];
    
    const cmsSections = await CmsContent.findAll({
      where: {
        tags: {
          [Op.overlap]: tagArray
        }
      }
    });
    res.status(200).json({
      success: true,
      data: cmsSections,
    }); 
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
}
