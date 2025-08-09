const express = require('express');
const { getTodos, createTodo, updateTodo, deleteTodo, getStats, seedTodos } = require('../controllers/todoController');
const { protect } = require('../middlewares/authMiddleware');

const router = express.Router();

router.use(protect);

router.get('/stats', getStats);
router.post('/seed', seedTodos);
router.get('/', getTodos);
router.post('/', createTodo);
router.put('/:id', updateTodo);
router.delete('/:id', deleteTodo);

module.exports = router; 