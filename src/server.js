const express = require('express');

const app = express();

const PORT = 3000;

// Première route
app.get('/', (req, res) => {
    res.send('Hello! Our DevOps application is running.');
});

// Route pour vérifier l'état du serveur
app.get('/api/status', (req, res) => {
    res.json({
        status: 'success',
        message: 'API is running',
        environment: 'development'
    });
});

// Démarrer le serveur
// Démarrer le serveur uniquement si ce fichier est exécuté directement
if (require.main === module) {
    app.listen(PORT, '0.0.0.0', () => {
        console.log(`Server is running on port ${PORT}`);
    });
}

// Exporter l'application pour les tests
module.exports = app;
