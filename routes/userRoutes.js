const express = require("express");
const router = express.Router();

const User = require("../models/User");


// Follow User
router.put("/follow/:id", async(req,res)=>{

    try{

        const userToFollow = await User.findById(req.params.id);
        const currentUser = await User.findById(req.body.userId);


        if(!currentUser.following.includes(userToFollow._id)){

            currentUser.following.push(userToFollow._id);
            userToFollow.followers.push(currentUser._id);

            await currentUser.save();
            await userToFollow.save();

        }

        res.json({
            message:"User followed successfully"
        });


    }catch(err){

        res.status(500).json({
            message:err.message
        });

    }

});

// Get User Profile
router.get("/:id", async(req,res)=>{

    try{

        const user =
        await User.findById(req.params.id)
        .select("-password");


        res.json(user);


    }catch(err){

        res.status(500).json({
            message:err.message
        });

    }

});

module.exports = router;