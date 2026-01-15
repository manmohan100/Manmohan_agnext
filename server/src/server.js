const fs = require('fs');
fs.writeFileSync('server_startup.log', 'Server starting...\n');

console.log('Starting server.js...');
const app = require('./app');
const sequelize = require('./config/database');
const dotenv = require('dotenv');

try {
    fs.appendFileSync('server_startup.log', 'Modules loaded.\n');
} catch (e) { }

dotenv.config();

const PORT = process.env.PORT || 5000;

async function startServer() {
    try {
        await sequelize.authenticate();
        console.log('Database connection established successfully.');

        // Sync models (force: false means it won't drop tables if they exist)
        await sequelize.sync({ force: false });
        console.log('Database synced.');

        app.listen(PORT, () => {
            console.log(`Server is running on port ${PORT}`);
        });
    } catch (error) {
        console.error('Unable to connect to the database:', error);
    }
}

startServer();
