const fs = require('fs');
const path = require('path');

const tempDir = path.join(__dirname, 'temp_files');
const filePath = path.join(tempDir, 'journal.txt');
const backupPath = path.join(tempDir, 'journal_updated.txt');

try {
  fs.mkdirSync(tempDir, { recursive: true });

  fs.writeFileSync(filePath, 'Entry 1: Created using Node.js fs module.\n', 'utf-8');
  console.log('Created:', path.basename(filePath));

  const firstRead = fs.readFileSync(filePath, 'utf-8');
  console.log('Read:\n' + firstRead.trim());

  fs.appendFileSync(filePath, 'Entry 2: Content updated using appendFileSync.\n', 'utf-8');
  const updatedRead = fs.readFileSync(filePath, 'utf-8');
  console.log('Updated:\n' + updatedRead.trim());

  fs.renameSync(filePath, backupPath);
  console.log('Renamed to:', path.basename(backupPath));

  fs.unlinkSync(backupPath);
  console.log('Deleted:', path.basename(backupPath));

  fs.rmdirSync(tempDir);
  console.log('Cleaned up temp folder.');
} catch (error) {
  console.error('File system error:', error.message);
}
