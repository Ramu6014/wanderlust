const Listing=require("../models/listing.js");
//index
module.exports.index=async (req,res)=>{
    let listings=await Listing.find();
    //console.log(listings);
    res.render("listings/index.ejs",{listings});
};
//renderNewForm
module.exports.renderNewForm=(req,res)=>{
    res.render("listings/new.ejs");
};
//addListing
module.exports.addListing=async(req,res)=>{
        let listing=req.body.listing;
        let newListing=new Listing(listing);
        newListing.owner=req.user._id;
        let url=req.file.path;
        let filename=req.file.filename;
        newListing.image={url,filename};
        await newListing.save();
        req.flash("success","New Listing Added!");
        //console.log(req.session);
        res.redirect("/listings");
}
//showSpecificListing
module.exports.showSpecificListing=async(req,res)=>{
    let {id}=req.params;
    let listing=await Listing.findById(id)
                .populate({path: "reviews",populate:{
                    path: "author"
                }})
                .populate("owner");
    //console.log(listing);
    if(!listing){
    req.flash("error","Listing not available!");
    return  res.redirect("/listings");
    }
    //console.log(listing);
    res.render("listings/show.ejs",{listing});
}
//renderEditForm
module.exports.renderEditForm=async(req,res)=>{
    let {id}=req.params;
    let listing = await Listing.findById(id);
    if(!listing){
        req.flash("error","Listing not available!");
        return res.redirect("/listings");
    }
    let originalImageUrl=listing.image.url;
    originalImageUrl=originalImageUrl.replace("/upload","/upload/h_180,w_250");
    res.render("listings/edit.ejs",{listing,originalImageUrl});
}
//updateListing
module.exports.updateListing=async(req,res)=>{
    let {id}=req.params;
    let listing=await Listing.findByIdAndUpdate(id,{...req.body.listing});
    if(req.file){
    let url=req.file.path;
    let filename=req.file.filename;
    listing.image={url,filename};
    await listing.save();
    }
    req.flash("success","Updated Listing!");
    res.redirect(`/listings/${id}`);
}
//destroyListing
module.exports.destroyListing=async (req,res)=>{
    let {id}=req.params;
    let deletedListing=await Listing.findByIdAndDelete(id);
    req.flash("success","Listing Deleted!");
    res.redirect("/listings");
}