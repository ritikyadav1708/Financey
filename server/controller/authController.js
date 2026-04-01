const User = require("../models/User"); //used to interact with database
const bcrypt = require("bcryptjs"); // used to hash password
const jwt = require("jsonwebtoken"); // used to create authentication token

exports.signup = async (req, res) => {
try {
// ✅ Prevent crash if body is undefined
const { name, email, password } = req.body || {};

// ✅ Validation
if (!name || !email || !password) {
    return res.status(400).json({
        message: "All fields are required"
    });
}

// ✅ Check existing user
const existingUser = await User.findOne({ email });

if (existingUser) {
    return res.status(400).json({
        message: "User already exists"
    });
}

// ✅ Hash password
const hashedPassword = await bcrypt.hash(password, 10);

// ✅ Create user
const user = await User.create({
    name,
    email,
    password: hashedPassword,
});

// ✅ Hide password
user.password = undefined;

res.status(201).json({
    message: "Signup Successful",
    user,
});

} catch (error) {
res.status(500).json({
    message: "Server Error",
    error: error.message,
});
}
};


exports.login = async (req,res)=>{
try{
    const {email , password } = req.body || {}
    if( !email || !password ){
        return res.status(400).json({
            message: "Email and Password are required"
        })
    }
    const user = await user.findOne({emai l})
    if(!user){
        return res.status(400).json({
            message: "User Not Found"
        });
    }
    const isMatch = await bycrypt.compare(password , user.password) 
    if(!isMatch){
        return res.status(400).json({
            message:"Invalid Credentials"
        })
    }
    user.password = undefined 
    res.status(200).json({
        message:"Login Successfully"
    })
}
catch(error){
res.status(500).json({
message: "Server Error",
error:error.message

})
}

}