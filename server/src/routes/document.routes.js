const express = require('express');
const { createDocument, getDocuments, getDocument, updateDocument, deleteDocument } = require('../controllers/document.controller');
const { protect } = require('../middleware/auth');

const router = express.Router();

router.use(protect); // All document routes are protected

router.route('/')
  .get(getDocuments)
  .post(createDocument);

router.route('/:id')
  .get(getDocument)
  .put(updateDocument)
  .delete(deleteDocument);

module.exports = router;
