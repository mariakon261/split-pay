const db = require('../config/db');
const bcrypt = require('bcrypt');

// register new user
exports.registerUser = async (req,res) => {
    // grab firstname, surname, email and password
    const { first_name, surname, email, password } = req.body;

    try {
        // query 
        const saltRounds = 10;
        const hashedPassword = await bcrypt.hash(password, saltRounds);
        const query = `INSERT INTO users(first_name, surname, email, password )
                        VALUES ($1, $2, $3, $4) 
                        RETURNING id, first_name, surname, email, created_at`;
        const newUser = await db.one(query, [first_name, surname, email, hashedPassword]);
        
        res.status(201).json({
            message: "User registered successfully!",
            user: newUser
        });
    }
    
    catch (error) {
        console.error("Registration error: ", error);
        // email already in use
        if (error.code === '23505') {
            return res.status(400).json({ message: "Email already in use" });
        }

        res.status(500).json({ message: "Server error during registration" });
    }
}

// login existing user
exports.loginUser = async (req,res) => {
    // grab email from request
    const { email, password } = req.body;
    
    try {
    const user = await db.oneOrNone('SELECT * FROM users WHERE email = $1', [email]);

    if (!user) {
        return res.status(401).json({ message: "Invalid email or password"});

    }
    const passwordMatch = await bcrypt.compare(password, hashedPassword);
    if (passwordMatch) {
        res.status(200).json({
            message: "User logged in!",
            user: {
                id: user.id,
                first_name: user.first_name,
                email: user.email
            }
        })
    }

    else {
        res.status(401).json({message: "Invalid email or password"})
    }
}
catch(error) {
    console.error("Login user error: ", error);
    res.status(500).json({error: error.message});
}
}

// get a specific user based on an id 
exports.getUserById = async (req, res) => {
    const userId= req.params.id;
    
    try {
        const user = await db.oneOrNone(`SELECT id, first_name, surname, email 
                 FROM users
                 WHERE id = $1`, [userId]);
        
        if (!user) {
            return res.status(404).json({message: "User not found"})
        }

        res.status(200).json(user);
    }
    catch(error) {
        console.error("Get user error: ", error);
        res.status(500).json({message:"Server error fetching user"})
    }
}


