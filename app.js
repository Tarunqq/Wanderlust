if(process.env.NODE_ENV != "production"){
    require('dotenv').config();
}

//console.log(process.env.SECRET)
// console.log(process.env.ATLASDB_URL);

const express=require("express");
const app=express();
const mongoose=require("mongoose");
//const MONGO_URL="mongodb://127.0.0.1:27017/wanderlust";
const dbUrl=process.env.ATLASDB_URL;
const methodOverride=require("method-override");
const path=require("path");
const ejsMate=require("ejs-mate");
const ExpressError=require("./utils/ExpressError.js");
const session=require("express-session");
const MongoStore=require("connect-mongo");
const flash=require("connect-flash");
const passport=require("passport");
//const localMongoose=require("passport-local-mongoose");
const LocalStrategy=require("passport-local").Strategy;
const User=require("./models/user.js");

const listingsRouter=require("./routes/listings.js");
const reviewsRouter=require("./routes/review.js");
const userRouter=require("./routes/user.js");
const pagesRouter=require("./routes/pages.js")

app.set("view engine","ejs");
app.set("views",path.join(__dirname,"views"));
app.use(express.urlencoded({extended:true}));
app.use(methodOverride("_method"));
app.engine("ejs",ejsMate);
app.use(express.static(path.join(__dirname,"/public")));

main()
.then(()=>{
    console.log("Connection Successful")
})
.catch((err)=>{
    console.log(err);
})

async function main() {
    await mongoose.connect(dbUrl);
}


const store=MongoStore.create({
    mongoUrl:dbUrl,
    //crypto: { secret: String(process.env.SECRET) },
    touchAfter:24*3600
})

store.on("error",(err)=>{
    console.log("ERROR IN MONGO SESSION STORE",err);
})

const sessionOptions={
    store,
    secret:String(process.env.SECRET),
    resave:false,
    saveUninitialized:false
}


app.use(session(sessionOptions));
app.use(flash());


app.use(passport.initialize());
app.use(passport.session());
passport.use(new LocalStrategy(User.authenticate()));

passport.serializeUser(User.serializeUser());
passport.deserializeUser(User.deserializeUser());

app.use((req,res,next)=>{
    res.locals.success=req.flash("success");
    res.locals.error=req.flash("error");
    res.locals.currUser = req.user;
    res.locals.search=req.query.search || "";
    res.locals.category = req.query.category || "";
    next();
})

// app.get("/testlisting",async (req,res)=>{
//     let sampllisting=new Listing({
//         title:"My New Villa",
//         description:"By the Beach",
//         price:1200,
//         location:"calangute, Goa",
//         country:"India"
//     })

//     await sampllisting.save();
//     res.send("Successful testing")
// }

// app.get("/demouser",async(req,res)=>{
//     let fakeuser=new User({
//         email:"abc123@gmail.com",
//         username:"delta-apnacollege"
//     })
    
//     let registeredUser=await User.register(fakeuser,"helloworld");
//     res.send(registeredUser);
// })

app.get("/", (req, res) => {
  res.redirect("/listings");
});

app.use("/listings",listingsRouter)
app.use("/listings/:id/review",reviewsRouter)
app.use("/",userRouter);
app.use("/",pagesRouter)

// app.use((req, res, next) => {
//   console.log("UNMATCHED REQUEST:", req.method, req.originalUrl);
//   next();
// });

app.all(/.*/,(req,res,next)=>{
    console.log("UNMATCHED REQUEST(Error route):", req.method, req.originalUrl);
    next(new ExpressError(404,"page not Found"));
})

app.use((err,req,res,next)=>{
    console.log(err);
    let{statusCode=500,message="Something went wrong!"}=err;
    //res.status(statusCode).send(message);
    res.status(statusCode).render("error.ejs",{err});
})

app.listen(8080,()=>{
    console.log("Server is Listening");
})

