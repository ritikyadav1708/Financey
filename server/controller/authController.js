const User = require("../models/User"); //used to interact with database
const bycrypt = require("bcryptjs");  // used to hash password
const jwt = require("jsonwebtoken"); //  used to create authentication token

// Signup API

exports.signup = async (req , res) =>{
    const {name , email , password } = req.body;
    try {

    }
}
