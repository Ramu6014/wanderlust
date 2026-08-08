const User=require("../models/user.js");

module.exports.renderSignup=(req,res)=>{
    res.render("users/signup.ejs");
}

module.exports.signup=async(req,res)=>{
    try{
        let {username,email,password}=req.body;
        let newUser=new User({
        email: email,
        username: username
                            })
        let registeredUser=await User.register(newUser,password);
        req.login(registeredUser,(err)=>{
            if(err){
                return next(err);
            }
            //console.log(registeredUser);
            req.flash("success","Welcome to Wanderlust!");
            res.redirect("/listings");
        })
    }catch(e){
        //console.log(e);
        req.flash("error",e.message);
        res.redirect("/signup");
    }
}

module.exports.renderSignin=(req,res)=>{
    res.render("users/signin.ejs");
}

module.exports.signin=async(req,res)=>{
    req.flash("success","Welcome to Wanderlust, You're logged-in");
    let redirectUrl=res.locals.redirectUrl ||  "/listings";
    res.redirect(redirectUrl);
}

module.exports.logOut=(req,res)=>{
    req.logout((err)=>{
        if(err){
            return next(err);
        }
        req.flash("success","you're logged-out!");
        res.redirect("/listings");
    })
}