import * as userModel from '../Models/usersModel.js';
import * as userSurveyModel from '../Models/userSurveyModel.js';
import { validateUser } from '../tools/validations.js';
import { generateToken, verifyToken } from "../Middleware/outh.js";
import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";

export async function getUserByID(req, res) {
    try {
        console.log('in get user by id')
        const user = await userModel.getUser({ id: req.params.id });
        res.status(200).json(user);
    }
    catch (error) {
        res.status(500).json({ error: `failed ${error}` });
    }
}

export async function getUserByEmail(req, res) {
    try {
        console.log('in get user by email')
        const user = await userModel.getUser({ email: req.params.email });
        res.status(200).json(user);
    }
    catch (error) {
        res.status(500).json({ error: `failed ${error}` });
    }
}

export async function login(req, res) {
    try {
        const { userId, password } = req.body;

        const hashedPassword = crypto.createHash('sha256').update(password).digest('hex');
        const user = await userModel.getUserByUserIdAndPasswordM(userId, hashedPassword);

        if (!user) {
            return res.status(401).json({ success: false, message: 'Invalid username or password' });
        }
        console.log(user)

        // // const token = generateAccessToken(user.id);

        // res.status(200).json({
        //     success: true,
        //     message: 'Login successful',
        //     // token: token,
        //     user: user
        // });
        const userWithoutPassword = { ...user };
                delete userWithoutPassword.password;
                let token = generateToken(userWithoutPassword);
                userWithoutPassword.token = token;
                res.json({ message: "Login successful", user: userWithoutPassword });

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
        const errors = validateUser(req.body)
        if (errors.length > 0) {
            res.status(401).json({ error: `Validation failed: ' ${errors.join(', ')}` })
        }
        else {
              const hashedPassword = await bcrypt.hash(password, 10);
              const userToSave = {
                name,
                email,
                phone,
                city,
                login_date: new Date().getTime(),
                password: hashedPassword
            };

            const result = await userModel.createUser(userToSave);
            res.status(200).json(result)
        }


    } catch (err) {
        console.error(err);
        res.status(500).json({ error: 'Server error while fetching the users' });
    }
}

export async function updateUser(req, res) {
    try {

        const errors = validateUser(req.body)
        if (errors.length > 0) {
            res.status(401).json({ error: `Validation user failed: ' ${errors.join(', ')}` })
        }
        {
            const result = await userModel.updateUser(req.params.id, req.body);
            res.status(200).json(result)
        }
    } catch (err) {
        console.error(err);
        res.status(500).json({ error: 'Server error while fetching the users' });
    }

}


export async function deleteUser(req, res) {

    try {
        const result = await userSurveyModel.getAllSurveyOfUser(req.params.id)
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