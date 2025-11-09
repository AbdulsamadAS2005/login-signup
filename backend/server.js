let express = require('express');
let cors = require('cors');
require('dotenv').config();
const app=express();
app.use(cors());
app.use(express.json());

const User = require('./models/User');

const jwt = require('jsonwebtoken');

let db = require('./connection');
db();

app.get('/', async (req, res) => {
    res.send(`this is tooliso Backend...`);
})

app.post('/loginUser', async (req, res) => {
    try {
        const { email, password } = req.body;

        // Basic input validation
        if (!email || !password) {
            return res.status(400).json({
                success: false,
                message: "Email and password are required"
            });
        }

        const user = await User.findOne({ email });

        if (!user) {
            return res.status(200).json({  // Keeping your 200 status for false
                success: false,
                message: "User not found"
            });
        }

        // Plain password comparison (as requested)
        if (user.password !== password) {
            return res.status(200).json({
                success: false,
                message: "Password is incorrect"
            });
        }

        // Token generation
        const token = jwt.sign(
            { userId: user._id },  // Fixed typo: changed newUser to user
            'myVeryStrongSecretKey123!@#',
            { expiresIn: '7d' }
        );

        return res.status(200).json({
            success: true,
            message: "Logged in successfully",
            token,
            user: {
                id: user._id,
                email: user.email,
                name: user.name,
                hasPurchased: user.hasPurchased
            }
        });

    } catch (error) {
        console.error("Login error:", error);
        return res.status(400).json({
            success: false,
            message: "Login failed"
        });
    }
});


app.post('/addUser', async (req, res) => {

    try {
        let { name, email, phone, country, password } = req.body;

        const exist = await User.findOne({ email });

        if (exist) {
            res.status(202).json({ success: false, message: 'Email is already registered' });
        }
        else {
            const newUser = new User({ name, email, phone, country, password });
            await newUser.save();
            const token = jwt.sign(
                { userId: newUser._id },
                'myVeryStrongSecretKey123!@#',
                { expiresIn: '7d' }
            );
            return res.status(201).json({
                success: true,
                message: 'User created successfully',
                token,
                user: {
                    id: newUser._id,
                    name: newUser.name,
                    email: newUser.email,
                    hasPurchased: newUser.hasPurchased
                },
            });
        }

    } catch (err) {
        res.status(500).json({ success: false, message: 'Server error', error: err.message });
    }

})


app.listen(5000,()=>{
    console.log("Done");
    
})