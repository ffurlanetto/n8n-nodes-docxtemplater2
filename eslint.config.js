const oldConfig = require('./.eslintrc.js');
delete oldConfig.root;
module.exports = [oldConfig];
