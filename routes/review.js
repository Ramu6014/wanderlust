const express=require("express");
const router=express.Router({mergeParams: true});

//require models
const Listing=require("../models/listing.js");
const Review =require("../models/review.js");


//include wrapAsync-function(improved version of try-catch)
const wrapAsync=require("../utils/wrapAsync.js");

//require validateReview middleware
const {validateReview,isLoggedIn,isReviewAuthor}=require("../middleware.js");

//require controllers
const reviewController=require("../controllers/review.js");

//post review
router.post("/",isLoggedIn,validateReview,wrapAsync(reviewController.createReview));

//delete review
router.delete("/:reviewId",isLoggedIn,isReviewAuthor,wrapAsync(reviewController.destroyReview));

module.exports=router;