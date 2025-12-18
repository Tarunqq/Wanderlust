const Listing=require("../models/listings");

module.exports.index=async  (req,res)=>{
    let {category,search}=req.query;

    let query={};

    if(category)
    {
        query.category=category;
    }

    if(search)
    {
        query.title={$regex:search,$options:"i"}
    }

    let allListings=await Listing.find(query);

    // let allListings=await Listing.find({});
    res.render("listings/index.ejs",{allListings,category,search})
}

module.exports.renderNewForm=async (req,res)=>{    
    res.render("listings/new.ejs")
}

module.exports.createListing=async (req,res,next)=>{
    const location = req.body.listing.location;

    const geoRes = await fetch(
    `https://api.maptiler.com/geocoding/${encodeURIComponent(location)}.json?key=${process.env.MAP_TOKEN}&limit=1`
     );
    const geoData = await geoRes.json();

    if (!geoData.features || geoData.features.length === 0) {
        req.flash("error", "Invalid location");
        return res.redirect("/listings/new");
        }

    // const [lng, lat] = geoData.features[0].geometry.coordinates;
    // console.log(lng, lat);

    // const respo=geoData.features;
    // console.log(respo)
    //res.send("done");
    
    // console.log(url+"...."+filename)
    // const geometry = geoData.features[0].geometry;
    // const [lng, lat] = geometry.coordinates;
    // console.log(lng, lat);

    let newlisting=new Listing(req.body.listing);
    newlisting.owner=req.user._id;
    if(req.file)
    {
        let url=req.file.path;
        let filename=req.file.filename;
        newlisting.image={url,filename}
    }
    newlisting.geometry=geoData.features[0].geometry;
    let savedListing=await newlisting.save();
    console.log(savedListing)
    req.flash("success","New Listing Created!");
    res.redirect("/listings");
}

module.exports.showListing=async (req,res)=>{
    let {id}=req.params;
    let details=await Listing.findById(id).populate({path:"review",populate:{path:"author"}}).populate("owner");
    if(!details){
        req.flash("error","Listing you requested does not exist!");
        return res.redirect("/listings");
    }
    //console.log(details.geometry);
    res.render("listings/show.ejs",{details});
}

module.exports.renderEditForm=async(req,res)=>{
    let {id}=req.params;
    let listing=await Listing.findById(id);
    if(!listing){
        req.flash("error","Listing you requested does not exist!");
        return res.redirect("/listings");
    }
    let originalImageUrl=listing.image.url;
    originalImageUrl=originalImageUrl.replace("/upload","/upload/w_250")
    res.render("listings/edit.ejs",{listing,originalImageUrl});
}

module.exports.updateListing=async(req,res)=>{
    let{id}=req.params;
    let listing=await Listing.findByIdAndUpdate(id,{...req.body.listing});
    if(typeof req.file!=="undefined")
    {
        let url=req.file.path;
        let filename=req.file.filename;
        listing.image={url,filename}
        await listing.save();
    }
    req.flash("success","Listing Updated!");
    res.redirect(`/listings/${id}`)
}

module.exports.destroyListing=async(req,res)=>{
    let {id}=req.params;
    let deleltedlisting=await Listing.findByIdAndDelete(id);
    console.log(deleltedlisting);
    req.flash("success","Listing Deleted!")
    res.redirect("/listings");
}