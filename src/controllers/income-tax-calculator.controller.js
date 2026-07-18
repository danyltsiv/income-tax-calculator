import { calculate } from '../services/income-tax-calculator.service.js';

export function extractTagsFromXml(req, res) {
  if (!req.file) {
    return res.status(400).json({ error: 'XML file is required' });
  }

  try {
    const xmlBuffer = req.file.buffer;
    const result = calculate(xmlBuffer);

    return res.json(result);
  } catch (err) {
    return res.status(400).json({
      error: 'Failed to parse XML',
      details: err.message
    });
  }
}
