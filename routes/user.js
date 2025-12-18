const express=require("express");
const router=express.Router();
const User=require("../models/user.js");
const passport = require("passport");
const {saveRedirectUrl}=require("../middleware.js");

const userController=require("../controller/user.js")

// router.get("/",(req,res)=>{
//     res.send("Hi, I am Root");
// })

router.route("/signup")
      .get(userController.renderSignupForm)
      .post(userController.signUp)

// router.get("/signup",userController.renderSignupForm)

// router.post("/signup",userController.signUp)

router.route("/login")
      .get(userController.loginRenderForm)
      .post(
          saveRedirectUrl,
          passport.authenticate("local", {
            failureRedirect: "/login",
            failureFlash: true,
          }),
          userController.login
        );

// router.get("/login",userController.loginRenderForm)

// router.post(
//   "/login",
//   saveRedirectUrl,
//   passport.authenticate("local", {
//     failureRedirect: "/login",
//     failureFlash: true,
//   }),
//   userController.login
// );

router.get("/logout",userController.logout)


// router.get("/logout", (req, res, next) => {
//     req.logout((err) => {
//         if (err) {
//             return next(err);
//         }
//         req.flash("success", "You are logged out!");
//         res.redirect("/listings");
//     });
// });


module.exports=router;