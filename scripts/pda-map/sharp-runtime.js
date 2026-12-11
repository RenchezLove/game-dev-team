const fs = require('node:fs');

const existingInstall = 'E:/tmp/pda_work/node_modules/sharp';
module.exports = fs.existsSync(existingInstall) ? require(existingInstall) : require('sharp');
