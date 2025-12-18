const mongoose=require("mongoose");
const schema=mongoose.Schema;
const Review=require("./review.js");

const listingSchema=new schema({
    title:{
        type:String,
        required:true
    },
    description:String,
    image:{
        type:{
            filename:String,
            url:String
        },
        default:{
            filename:"Default-Img",
            url:"https://plus.unsplash.com/premium_photo-1664361480872-6416aab14696?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MjB8fHRyYXZlbHxlbnwwfHwwfHx8MA%3D%3D"
        },
        // set:(v)=>{
        //         return v===""?{
        //             filename:"Default-Img",
        //             url:"https://plus.unsplash.com/premium_photo-1664361480872-6416aab14696?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MjB8fHRyYXZlbHxlbnwwfHwwfHx8MA%3D%3D"
        //         }:v;
        // }
        set: (v) => {
    // If URL or filename is missing OR blank
    if (!v.url || !v.filename || v.url.trim() === "" || v.filename.trim() === "") {
        return {
            filename: "Default-Img",
            url: "https://plus.unsplash.com/premium_photo-1664361480872-6416aab14696?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MjB8fHRyYXZlbHxlbnwwfHwwfHx8MA%3D%3D"
        };
    }
    return v;
        }

    },
    price:Number,
    location:String,
    country:String,
    review:[{
        type:schema.Types.ObjectId,
        ref:"Review"
    }],
    owner:{
        type:schema.Types.ObjectId,
        ref:"User"
    },
    geometry: {
    type: {
      type: String, // Don't do `{ location: { type: String } }`
      enum: ['Point'], // 'location.type' must be 'Point'
      required: true
    },
    coordinates: {
      type: [Number],
      required: true
    }
  },
  category:{
    type:String,
    enum:["Trending","Rooms","Iconic Cities","Mountains","Castle","Amazing Pools","Camping","Farms","Arctic"]
  }
})

listingSchema.post("findOneAndDelete",async(listing)=>{
    if(listing)
    {
        await Review.deleteMany({_id:{$in:listing.review}});
    }
})

const Listing=mongoose.model("Listing",listingSchema);
module.exports=Listing;