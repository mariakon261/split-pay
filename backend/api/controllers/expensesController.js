const db = require('../config/db');

// endpoint POST /expenses adds a new expense 
exports.addExpense = async (req,res) => {
    const { user_id, category_id, amount, description } = req.body;

    try {
        const query = `INSERT INTO expenses(user_id, category_id, amount, description)
                      VALUES ($1, $2, $3, $4) RETURNING *`
        const newExpense = await db.one(query, [user_id, category_id, amount, description]);

        res.status(201).json(newExpense)
    }
    catch(error) {
        console.error("Error when adding a new expense.", error);
        res.status(500).json({error: "Failed to add a new expense"})
    }
}

// endpoint GET /expenses/:userId a user can see all their expenses
exports.getUserExpenses = async (req,res) => {
    
    try { // grab user id
        const { userId } = req.params;
        const query = `SELECT * FROM expenses 
                        WHERE user_id = $1 ORDER BY created_at DESC`
        
        const expenses = await db.any(query, [userId]);
        // return expenses in json format
        res.status(200).json(expenses);
    }
    catch (error) {
        console.error("Error fetching user expenses: ", error);
        res.status(500).json({error: "Failed to fetch expenses."});
    }
    
}

// endpoint GET /expenses/ get all logged expenses
exports.getAllExpenses = async (req,res) => {
    
    try {
        const query = `SELECT * FROM expenses 
                    ORDER BY created_at DESC`
        
        const expenses = await db.any(query);
        // return expenses in json format
        res.status(200).json(expenses);
    }
    catch (error) {
        console.error("Error fetching expenses: ", error);
        res.status(500).json({error: "Failed to fetch expenses."});
    }
    
}

// endpoint DELETE /expenses/:userId delete all expenses of a specific user

exports.deleteAllUserExpenses = async (req,res) => {
    try {
        const { userId } = req.params;
        const query = `DELETE FROM expenses WHERE user_id = $1`;

        await db.none(query, [userId]);

        res.status(200).json({message: `All expenses of user ${userId} have been deleted.`})
    }
    catch(error) {
        console.error("Error deleting the expenses of the user ${userId}.");
        res.status(500).json({error: `Failed to delete expenses of user ${userId}.`})
    }
}

// endpoint DELETE /expenses/:expenseId
exports.deleteExpense = async (req, res) => {
    try {
        const { id } = req.params;
        const { user_id } = req.body; // CHANGE THIS TO JWT !!
        // if both user id and expense id match:
        const query = `DELETE FROM expenses WHERE id = $1 AND user_id = $2`;
        
        const result = await db.result(query, [id, user_id]);

        if (result.rowCount === 0) {
            return res.status(403).json({ 
                error: "Unauthorized: You do not have permission to delete this expense, or it does not exist." 
            });
        }

        res.status(200).json({ message: "Expense deleted successfully" });
    } catch (error) {
        console.error("Error deleting expense:", error);
        res.status(500).json({ error: "Failed to delete expense" });
    }
};

// PUT /api/expenses/:id
exports.updateExpense = async (req, res) => {
    try {
        const { id } = req.params;
        const { amount, category_id, description, user_id } = req.body;
        
        const query = `
            UPDATE expenses 
            SET amount = $1, category_id = $2, description = $3 
            WHERE id = $4 AND user_id = $5
            RETURNING *`;
        
        const updatedExpense = await db.oneOrNone(query, [amount, category_id, description, id, user_id]);

        if (!updatedExpense) {
            return res.status(404).json({ error: "Expense not found or unauthorized" });
        }

        res.status(200).json(updatedExpense);
    } catch (error) {
        console.error("Error updating expense:", error);
        res.status(500).json({ error: "Failed to update expense" });
    }
};