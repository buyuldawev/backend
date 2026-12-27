import {Router} from "express"
import { authController } from "./controller.js";

const router: Router = Router();

router.post("/register", authController.register);
router.get("/checkme", authController.checkme);

export {router}