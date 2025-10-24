const Property = require('../models/Property');

// @desc    Get all properties
// @route   GET /api/properties
// @access  Public
exports.getProperties = async (req, res, next) => {
  try {
    const { ville, prixMin, prixMax, typeBien, chambres } = req.query;

    let query = { statut: 'active' };

    // Filtres
    if (ville) {
      query['localisation.ville'] = { $regex: ville, $options: 'i' };
    }
    if (prixMin || prixMax) {
      query.prix = {};
      if (prixMin) query.prix.$gte = Number(prixMin);
      if (prixMax) query.prix.$lte = Number(prixMax);
    }
    if (typeBien) {
      query.typeBien = typeBien;
    }
    if (chambres) {
      query['caracteristiques.chambres'] = { $gte: Number(chambres) };
    }

    const properties = await Property.find(query)
      .populate('proprietaire', 'nom prenom avatar')
      .sort({ createdAt: -1 });

    res.status(200).json({
      success: true,
      count: properties.length,
      properties
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Get single property
// @route   GET /api/properties/:id
// @access  Public
exports.getProperty = async (req, res, next) => {
  try {
    const property = await Property.findById(req.params.id)
      .populate('proprietaire', 'nom prenom avatar email telephone');

    if (!property) {
      return res.status(404).json({
        success: false,
        message: 'Propriété introuvable'
      });
    }

    // Incrémenter les vues
    property.nombreVues += 1;
    await property.save();

    res.status(200).json({
      success: true,
      property
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Create property
// @route   POST /api/properties
// @access  Private (hote, superadmin)
exports.createProperty = async (req, res, next) => {
  try {
    req.body.proprietaire = req.user._id;

    const property = await Property.create(req.body);

    res.status(201).json({
      success: true,
      property
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Update property
// @route   PUT /api/properties/:id
// @access  Private (owner or admin)
exports.updateProperty = async (req, res, next) => {
  try {
    let property = await Property.findById(req.params.id);

    if (!property) {
      return res.status(404).json({
        success: false,
        message: 'Propriété introuvable'
      });
    }

    // Vérifier la propriété
    if (property.proprietaire.toString() !== req.user._id.toString() && req.user.role !== 'superadmin') {
      return res.status(403).json({
        success: false,
        message: 'Non autorisé à modifier cette propriété'
      });
    }

    property = await Property.findByIdAndUpdate(req.params.id, req.body, {
      new: true,
      runValidators: true
    });

    res.status(200).json({
      success: true,
      property
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Delete property
// @route   DELETE /api/properties/:id
// @access  Private (owner or admin)
exports.deleteProperty = async (req, res, next) => {
  try {
    const property = await Property.findById(req.params.id);

    if (!property) {
      return res.status(404).json({
        success: false,
        message: 'Propriété introuvable'
      });
    }

    // Vérifier la propriété
    if (property.proprietaire.toString() !== req.user._id.toString() && req.user.role !== 'superadmin') {
      return res.status(403).json({
        success: false,
        message: 'Non autorisé à supprimer cette propriété'
      });
    }

    await property.deleteOne();

    res.status(200).json({
      success: true,
      message: 'Propriété supprimée'
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Get my properties
// @route   GET /api/properties/my-properties
// @access  Private
exports.getMyProperties = async (req, res, next) => {
  try {
    const properties = await Property.find({ proprietaire: req.user._id })
      .sort({ createdAt: -1 });

    res.status(200).json({
      success: true,
      count: properties.length,
      properties
    });
  } catch (error) {
    next(error);
  }
};


