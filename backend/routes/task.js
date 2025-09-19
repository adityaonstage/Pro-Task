const express = require('express');
const router = express.Router();
const auth = require('../middleware/auth');
const taskController = require('../controllers/taskController');

// Tasks for a project
router.post('/:projectId', auth, taskController.createTask);
router.get('/:projectId', auth, taskController.getTasks);

// Task by id
router.put('/update/:id', auth, taskController.updateTask);
router.patch('/status/:id', auth, taskController.updateTaskStatus);
router.delete('/:id', auth, taskController.deleteTask);

module.exports = router;
