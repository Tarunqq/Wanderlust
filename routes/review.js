const express=require("express");
const router=express.Router({mergeParams:true});
const wrapAsync=require("../utils/wrapAsync.js");
const ExpressError=require("../utils/ExpressError.js");
//const {reviewSchema}=require("../schema.js");
const Listing=require("../models/listings.js");
const review=require("../models/review.js");
const {validateReview,isLoggedin,isReviewAuthor}=require("../middleware.js")

const reviewController=require("../controller/review.js")

//post route
router.post("/",validateReview,isLoggedin,wrapAsync(reviewController.createReview))

//Delete Route
router.delete("/:reviewId",isLoggedin,isReviewAuthor,wrapAsync(reviewController.destroyReview))

module.exports=router;