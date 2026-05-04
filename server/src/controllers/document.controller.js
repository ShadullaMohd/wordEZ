const prisma = require('../config/db');
const { z } = require('zod');

const documentSchema = z.object({
  title: z.string().min(1),
  content: z.any(),
  type: z.enum(['assignment', 'resume', 'note', 'document']),
  template: z.string().optional(),
  tags: z.array(z.string()).optional(),
  isPinned: z.boolean().optional(),
});

exports.createDocument = async (req, res, next) => {
  try {
    const data = documentSchema.parse(req.body);
    const doc = await prisma.document.create({
      data: {
        ...data,
        content: JSON.stringify(data.content), // Storing JSON as string or parsed dependent on postgres JSON field
        userId: req.user.id
      }
    });
    res.status(201).json({ success: true, data: doc });
  } catch (error) {
    if (error instanceof z.ZodError) return res.status(400).json({ success: false, message: error.errors });
    next(error);
  }
};

exports.getDocuments = async (req, res, next) => {
  try {
    const docs = await prisma.document.findMany({
      where: { userId: req.user.id },
      orderBy: { updatedAt: 'desc' }
    });
    res.status(200).json({ success: true, data: docs });
  } catch (error) {
    next(error);
  }
};

exports.getDocument = async (req, res, next) => {
  try {
    const doc = await prisma.document.findFirst({
      where: { id: req.params.id, userId: req.user.id }
    });
    if (!doc) return res.status(404).json({ success: false, message: 'Not found' });
    res.status(200).json({ success: true, data: doc });
  } catch (error) {
    next(error);
  }
};

exports.updateDocument = async (req, res, next) => {
  try {
    const data = documentSchema.partial().parse(req.body);
    
    // Check ownership
    const doc = await prisma.document.findFirst({ where: { id: req.params.id, userId: req.user.id } });
    if (!doc) return res.status(404).json({ success: false, message: 'Not found' });

    const updateData = { ...data };
    if (data.content) updateData.content = JSON.stringify(data.content);

    const updatedDoc = await prisma.document.update({
      where: { id: req.params.id },
      data: updateData
    });
    
    res.status(200).json({ success: true, data: updatedDoc });
  } catch (error) {
    if (error instanceof z.ZodError) return res.status(400).json({ success: false, message: error.errors });
    next(error);
  }
};

exports.deleteDocument = async (req, res, next) => {
  try {
    const doc = await prisma.document.findFirst({ where: { id: req.params.id, userId: req.user.id } });
    if (!doc) return res.status(404).json({ success: false, message: 'Not found' });

    await prisma.document.delete({ where: { id: req.params.id } });
    res.status(200).json({ success: true, data: {} });
  } catch (error) {
    next(error);
  }
};
