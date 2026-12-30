const express = require("express");
const router = express.Router();
const User = require('../models/user.js');
const passport = require('passport');


//signup
router.post("/", async (req, res) => {
    try{
        let {username, email, password, confirmPassword} = req.body;

        // checking all fields 
        if(!username || !email || !password || !confirmPassword){
            return res.status(400).json({
                message: "All fields are required"
            })
        }

        // checking password
        if(password !== confirmPassword){
            return res.status(400).json({
                message: "Password must be same"
            })
        }
        const newUser = new User({username, email});

        const registeredUser = await User.register(newUser, password);
        console.log("User registered successfully", registeredUser.email);

        // Send JSON response to React frontend
    return res.status(201).json({
      message: "Account created successfully"
    });
    } catch(err) {
        console.log("Signup error", err);

         if (err.name === "UserExistsError" || err.code === 11000) {
      return res.status(409).json({
        message: "Email already registered. Please use another email."
      });
    }

    return res.status(500).json({
      message: err.message || "Signup failed"
    });

    }
})

//login 

router.post("/login", (req, res, next) => {
  passport.authenticate("local", (err, user, info) => {
    if (err) {
      return next(err);
    }

    if (!user) {
      return res.status(401).json({
        message: "Invalid email or password"
      });
    }

    req.logIn(user, (loginErr) => {
      if (loginErr) {
        return next(loginErr);
      }

      return res.status(200).json({
        message: "Login successful",
        user: {
          id: user._id,
          username: user.username,
          email: user.email
        }
      });
    });
  })(req, res, next);
});

//  check whether user is logged in 

router.get("/me", (req, res) => {
  if(!req.isAuthenticated()){
    return res.status(401).json({
      message: "User is not logged in"
    });
  }

  return res.status(200).json({
    user: {
      id: req.user._id,
      username: req.user.username,
      email: req.user.email
    }
  });
});

// Logout user

router.post("/logout", (req, res, next) => {
  req.logout((err) => {
    if(err) {
      return next(err);
    }
    req.session.destroy((err) => {
      if(err) {
        return next(err);
      }
       res.clearCookie("connect.sid");

      return res.status(200).json({
        message: "Logout successful"
      });
    });
  });
})


module.exports = router;