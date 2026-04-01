const express = require('express');
const router = express.Router();
const userController = require('../controllers/userController');

// Rota para CRIAR (Create) uma linha
router.post('/bus-user', userController.createUser);

//Rota para LER (Read) todos os registros de linha
router.get('/bus-user', userController.getAllUsers);

//Rota para LER (Read) uma linha pelo ID
router.get('/bus-user/:id', userController.getUserById);

//Rota para ATUALIZAR (Update) uma linha pelo ID
router.put('/bus-user/:id', userController.updateUser);

//Rota para DELETAR (Delete) uma linha pelo ID
router.delete('/bus-user/:id', userController.deleteUser);

module.exports = router;   