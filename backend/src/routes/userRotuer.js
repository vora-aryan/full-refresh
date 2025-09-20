const userRouter = require("express").Router();
const userController = require("../controllers/userController");

userRouter.get("/", userController.getAllUser);

userRouter.post("/register", userController.registerUser);

userRouter.post("/update", userController.updateUser);

userRouter.post("/delete", userController.deleteUser);

userRouter.post("/login", userController.loginUser);

userRouter.post("/logout", userController.logoutUser);

module.exports = userRouter;
