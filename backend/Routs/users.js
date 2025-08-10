import express from "express";
import {getAllUsersName, addNewUser, authenticateUser, updateUserData} from "../controllers/users.js";

const router = express.Router();

router.get('/', getAllUsersName)
router.post('/register-new-user', addNewUser)
router.post('/authenticate-user', authenticateUser)
router.put('/update-user-data', updateUserData)

export default router;

