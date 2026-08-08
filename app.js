if(process.env.NODE_ENV != "production"){
require("dotenv").config();
}
//express
const express=require('express');
const app=express();
const port=8080;
const MONGODB_URL=process.env.MONGODB_URL;
//mongoose
const mongoose=require('mongoose');
async function main(){
    await mongoose.connect(MONGODB_URL);
}
main()
.then(()=>{
    console.log("connection established successfully");
})
.catch((err)=>{
    console.log(err);
})

//ejs
const ejs=require('ejs');
const path=require('path');

//method-override
const methodOverride=require('method-override');

//ejs-mate
const ejsMate=require('ejs-mate');


//require User model
const User=require("./models/user.js");

//require passport
const passport=require("passport");
//passport-local-strategy
const LocalStrategy=require("passport-local");

//connect-flash
const flash=require("connect-flash");

//require express-session
const session=require("express-session");
//require connect-mongo
const MongoStore = require('connect-mongo').default;

const store=MongoStore.create({
    mongoUrl: MONGODB_URL,
    crypto:{
        secret: process.env.SECRET
    },
    touchAfter: 24 * 3600
  })

store.on("error",(err)=>{
    console.log("ERROR OCCURED IN MONGO SESSION STORE",err);
})

const sessionOptions={
    store,
    secret: process.env.SECRET,
    resave: false,
    saveUninitialized: true,
    cookie:{
        expires: Date.now()+7*24*60*60*1000,
        maxAge: 7*24*60*60*1000,
        httpOnly: true
    }
}


//root route
// app.get("/",(req,res)=>{
//     res.send("Hi,I'm root");
// });


//middlewares
app.set("view engine","ejs");
app.set("views",path.join(__dirname,"views"));
app.use(express.urlencoded({extended: true}));
app.use(express.json());
app.use(methodOverride("_method"));
app.engine("ejs",ejsMate);
app.use(express.static(path.join(__dirname,"public")));

//session-middleware
app.use(session(sessionOptions));
//flash-middleware
app.use(flash());
//passport

app.use(passport.initialize());
app.use(passport.session());
passport.use(new LocalStrategy(User.authenticate()));
passport.serializeUser(User.serializeUser());
passport.deserializeUser(User.deserializeUser());



//require the listingRouter
const listingRouter=require("./routes/listing.js");
//require the reviewRouter
const reviewRouter=require("./routes/review.js");
//requrie the userRouter
const userRouter=require("./routes/user.js");


//require custom error-class
const ExpressError=require("./utils/ExpressError.js");


app.use((req,res,next)=>{
    res.locals.success=req.flash("success");
    res.locals.error=req.flash("error");
    res.locals.currUser=req.user;
    //console.log(res.locals.success);
    next();
})


app.use("/listings",listingRouter);
app.use("/listings/:id/reviews",reviewRouter);
app.use("/",userRouter);


//demoUser
// app.get("/demouser",async(req,res)=>{
//     let fakeUser=new User({
//         email: "student@gmail.com",
//         username: "delta-student"
//     });
//     let registeredUser=await User.register(fakeUser,"helloworld");
//     console.log(registeredUser);
//     res.send(registeredUser);
// })



//ACCEPT ALL HTTP METHODS if nothing matches
app.all("/*splat",(req,res,next)=>{
    let {splat}=req.params;
    //console.log(splat);
    next(new ExpressError(404,"Page Not Found"));
})

//custom-error handling middlwares
app.use((err,req,res,next)=>{
   let{statusCode=500,message="Something went wrong!"}=err;
  // res.status(statusCode).send(message);
    res.status(statusCode).render("error.ejs",{message});
})


//server listening on port 8080
app.listen(port,()=>{
    console.log(`server is listening on port ${port}`);
})