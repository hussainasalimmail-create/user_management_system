import express from "express"
import userController from "../controller/userController.js"

const router = express.Router()

router.get("/",userController.login)
router.get("/signUp", userController.signUp)
router.post("/signUp",userController.signUpUser)
router.post("/login",userController.loginUser)
router.get("/home",userController.home)


const userRout = router;
export default userRout;