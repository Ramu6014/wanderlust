const Listing=require("./models/listing.js");
const Review=require("./models/review.js");
//require listingSchema (Joi)
const {listingSchema,reviewSchema}=require("./Schema.js");

//require custom error-class
const ExpressError=require("./utils/ExpressError.js");

module.exports.isLoggedIn=(req,res,next)=>{
    //console.log(req.user);
    if(!req.isAuthenticated()){
         //console.log(req.path+"..."+req.originalUrl);
         req.session.redirectUrl=req.originalUrl;
        req.flash("error","you're not logged-in!");
        return res.redirect("/signin");
    }
    next();
}

module.exports.saveRedirectUrl=(req,res,next)=>{
    if(req.session.redirectUrl){
        res.locals.redirectUrl=req.session.redirectUrl
    }
    next();
}

module.exports.isOwner=async(req,res,next)=>{
    let {id}=req.params;
    let listing=await Listing.findById(id);
    if(!listing.owner._id.equals(res.locals.currUser._id)){
        req.flash("error","You don't have permission to edit!");
        return res.redirect(`/listings/${id}`);
    }
    next();
}

//validation for listing using Joi
module.exports.validateListing=(req,res,next)=>{
        
        let {error}=listingSchema.validate(req.body,{
            abortEarly: false
        });
        if(error){
            let errorMsg=error.details.map((el)=> el.message).join(",");
            throw new ExpressError(400,errorMsg);
        }
        else{
            next();
        }
}

module.exports.validateReview=(req,res,next)=>{
    let {error}=reviewSchema.validate(req.body,{
        abortEarly: false
    });
    if(error){
        let errorMsg=error.details.map((el)=> el.message).join(",");
        throw new ExpressError(400,errorMsg);
    }
    else{
        next();
    }
}


module.exports.isReviewAuthor=async(req,res,next)=>{
    let {id,reviewId}=req.params;
    let review=await Review.findById(reviewId);
    if(!review.author._id.equals(res.locals.currUser._id)){
        req.flash("error","You're not the author for this Review");
        return res.redirect(`/listings/${id}`);
    }
    next();
}