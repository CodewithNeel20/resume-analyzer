const pdf = require('pdf-parse');
const mammoth = require('mammoth');
const fs = require('fs').promises;

const parseResume = async (filePath) => {
  try {
    const ext = filePath.split('.').pop().toLowerCase();
    let text = '';

    if (ext === 'pdf') {
      const dataBuffer = await fs.readFile(filePath);
      const data = await pdf(dataBuffer);
      text = data.text;
    } else if (ext === 'docx' || ext === 'doc') {
      const result = await mammoth.extractRawText({ path: filePath });
      text = result.value;
    }

    return text;
  } catch (error) {
    throw new Error('Failed to parse resume: ' + error.message);
  }
};

module.exports = { parseResume };