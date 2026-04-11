import express from "express"
import { Router } from "express"
import { createUser, getUser } from "../controllers/user.controller.js"

const router = Router()
// const router = express.Router()

router.route("/createUser").post(createUser)

// router.route("/getUser").get(getUser)

export default router