const express = require('express');
const router = express.Router();
const expensesController = require('../controllers/expensesController');

// endpoint POST /api/expenses
router.post('/', expensesController.addExpense)

// endpoint GET /api/expenses/:userId
router.get('/:userId', expensesController.getUserExpenses);

// endpoint GET /api/expenses
router.get('/', expensesController.getAllExpenses);

// endpoint DELETE /api/expenses/:userId
router.delete('/:userId', expensesController.deleteAllUserExpenses);

// endpoint DELETE /expenses/:expenseId
router.delete('/:expenseId', expensesController.deleteExpense);

// endpoint PUT /api/expenses/:id
router.put('/:id', expensesController.updateExpense);

module.exports = router;