import * as userModel from '../Models/usersModel.js';
import * as userSurveyModel from '../Models/userSurveyModel.js';
import { validateUser } from '../tools/validations.js';
import { generateToken, verifyToken } from "../Middleware/outh.js";

import { createHash } from 'crypto';


export async function getUserByID(req, res) {
    try {
        console.log('in get user by id')
        const user = await userModel.getUser({ id: req.id });
        res.status(200).json(user);
    }
    catch (error) {
        res.status(500).json({ error: `failed ${error}` });
    }
}

export async function getUserByEmail(email) {
    try {
        console.log('in get user by email')
        const user = await userModel.getUser({ email: email });
        console.log(user)
        return user
    }
    catch (error) {
        console.log(error)
        return null
    }
}

export async function login(req, res) {
    try {
        const { email, password } = req.body;
        const hashedPassword = createHash('sha256').update(password).digest('hex');
        const user = await userModel.getUserByUserIdAndPassword(email, hashedPassword);
        console.log(user)

        if (!user) {
            return res.status(400).json({ success: false, message: 'Invalid userId or password' });
        }
        console.log(user)

        const token = generateToken(user.id, user.email);

        res.status(200).json({
            success: true,
            message: 'Login successful',
            token: token,
            user: user
        });

    } catch (error) {
        console.error(error);
        res.status(500).json({ error: 'Failed to fetch user' });
    }

}


export async function getAllUsers(req, res) {
    try {
        console.log("in get all users")
        if (Object.keys(req.query).length > 0) {
            const users = await userModel.getUser(req.query);
            res.status(200).json(users);

        } else {
            const users = await userModel.getAllUsers();
            res.status(200).json(users);
        }
    } catch (error) {
        console.error(error);
        res.status(500).json({ error: `Server error while fetching the users ${error}` });
    }
}



export async function register(req, res) {
    try {
        const errors = validateUser(req.body);
        if (errors.length > 0) {
            return res.status(400).json({ error: `Validation failed: ${errors.join(', ')}` });
        }

        const { name, email, password, phone, city } = req.body;
        const hashedPassword = createHash('sha256').update(password).digest('hex');

        const userToSave = {
            name,
            email,
            phone,
            city,
            login_date: new Date(),
            password: hashedPassword
        };

        const result = await userModel.createUser(userToSave);
        console.log(result)
        const token = generateToken(result.id, result.email);

        const userWithoutPassword = { ...result };
        delete userWithoutPassword.password;
        userWithoutPassword.token = token;

        return res.status(200).json({ message: "Register successful", user: userWithoutPassword,token: token });

    } catch (err) {
        console.error("Registration Error:", err);

        // טיפול בשגיאות DB ספציפיות
        if (err.code === 'ER_DUP_ENTRY') {
            return res.status(409).json({ error: "האימייל כבר רשום במערכת. אנא נסה אימייל אחר או התחבר." });
        }

        // שגיאות אחרות
        return res.status(500).json({ error: "אירעה שגיאה בשרת, אנא נסה שוב מאוחר יותר." });
    }
}

export async function updateUser(req, res) {
    try {

        const errors = validateUser(req.body)
        if (errors.length > 0) {
            res.status(401).json({ error: `Validation user failed: ' ${errors.join(', ')}` })
        }
        {
            const result = await userModel.updateUser(req.id, req.body);
            res.status(200).json(result)
        }
    } catch (err) {
        console.error(err);
        res.status(500).json({ error: 'Server error while fetching the users' });
    }

}


export async function deleteUser(req, res) {

    try {
        const result = await userSurveyModel.getAllSurveyOfUser(req.id)
        if (result.length > 0) {
            res.status(401).json("This user has surveys, he can not be deleted")
        }
        else {
            result = await userModel.deleteUser(req.params.id)
            res.status(200).json(result)
        }



    } catch (error) {
        res.status(500).json({ error: `delete user was faild ${error}` })
    }
}