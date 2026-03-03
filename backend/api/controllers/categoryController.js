const db = require('../config/db');

// endpoint GET /api/categories 
// returns all available categories
exports.getAllCategories = async (req,res) => {
    try {
        const query = `SELECT * FROM categories`
        const categories = await db.any(query);

        res.status(200).json(categories)
    }
    catch(error) {
        console.error("Error fetching categories: ", error)
        res.status(500).json({ error: "Failed to fetch categories."})
    }
}