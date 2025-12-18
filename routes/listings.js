const express=require("express");
const router=express.Router();
const Listing=require("../models/listings.js");
const wrapAsync=require("../utils/wrapAsync.js");
const ExpressError=require("../utils/ExpressError.js");
const {listingSchema}=require("../schema.js");
const {isLoggedin,isOwner,validateListing}=require("../middleware.js");

const listingController=require("../controller/listings.js");
const multer=require('multer');
const {storage}=require("../cloudConfig.js")
const upload=multer({storage});

router.route("/")
    .get(wrapAsync(listingController.index))
    .post(isLoggedin,validateListing,upload.single('listing[image][url]'),wrapAsync(listingController.createListing))
    // .post(upload.single('listing[image][url]'),(req,res)=>{res.send(req.file)});

//Index Route
//router.get("/",wrapAsync(listingController.index));

//new route
router.get("/new",isLoggedin,listingController.renderNewForm)

//create route
//router.post("/",isLoggedin,validateListing,wrapAsync(listingController.createListing))

router.route("/:id")
    .get(wrapAsync(listingController.showListing))
    .put(isLoggedin,isOwner,upload.single('listing[image][url]'),validateListing,wrapAsync(listingController.updateListing))
    .delete(isLoggedin,isOwner,wrapAsync(listingController.destroyListing))

//show route
//router.get("/:id",wrapAsync(listingController.showListing))

//Edit route
router.get("/:id/edit",isLoggedin,isOwner,wrapAsync(listingController.renderEditForm))

//Update route
//router.put("/:id",isLoggedin,isOwner,validateListing,wrapAsync(listingController.updateListing));

//Delete route
//router.delete("/:id", isLoggedin,isOwner,wrapAsync(listingController.destroyListing))

module.exports=router;