const express=require("express");
const router=express.Router();

//require model
const Listing=require('../models/listing.js');

//require cloudinary and storage from cloudConfig
const {storage}=require("../cloudConfig.js");
//require multer
const multer=require("multer");
const upload=multer({storage});

//include wrapAsync-function(improved version of try-catch)
const wrapAsync=require("../utils/wrapAsync.js");


//require isLoggedIn middleware
const {isLoggedIn,isOwner,validateListing}=require("../middleware.js");
//console.log(isLoggedIn);

//controllers
const listingController=require("../controllers/listing.js");

//get allListings(INDEX ROUTE)
router.get("/",wrapAsync(listingController.index));

//new route
router.get("/new",isLoggedIn,listingController.renderNewForm)

//post route
 router.post("/",validateListing,isLoggedIn,upload.single('listing[image]'),wrapAsync(listingController.addListing));


//show specific list
router.get("/:id",wrapAsync(listingController.showSpecificListing));

//edit route
router.get("/:id/edit",isLoggedIn,isOwner,wrapAsync(listingController.renderEditForm));
//update route
router.patch("/:id",isLoggedIn,isOwner,validateListing,upload.single('listing[image]'),wrapAsync(listingController.updateListing));

//destroy route
router.delete("/:id",isLoggedIn ,isOwner,wrapAsync(listingController.destroyListing));


module.exports=router;