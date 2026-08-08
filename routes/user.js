const express=require("express");
const router=express.Router();
const User=require("../models/user.js");
const passport=require("passport");
const {saveRedirectUrl}=require("../middleware.js");

//user controllers
const userController=require("../controllers/user.js");


router.route("/signup")
      .get(userController.renderSignup)
      .post(userController.signup);


router.route("/signin")
      .get(userController.renderSignin)
      .post(saveRedirectUrl,passport.authenticate(
    "local", {failureRedirect: "/signin",failureFlash: true}
),userController.signin);


router.get("/logout",userController.logOut)

module.exports=router;