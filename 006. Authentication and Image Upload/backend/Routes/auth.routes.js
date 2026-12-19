import express, { Router } from "express"
import { logout, login, signUp } from "../controllers/auth.controllers.js";

const authRouter = express(Router())


authRouter.post("/signup",signUp)
authRouter.post("/login",login)
authRouter.post("/logout",logout)
export default authRouter;