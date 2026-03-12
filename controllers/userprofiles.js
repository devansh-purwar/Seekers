const UserProfile = require('../models/userProfile');
const Room = require('../models/room');
const User = require('../models/user');
const { cloudinary } = require('../cloudinary');
const mongoose = require('mongoose');
var ObjectId = require('mongodb').ObjectId;

module.exports.index = async (req, res, next) => {
    const userProfiles = await UserProfile.find({ 'profilePrivacy' : { $ne : 'Hidden'}});
    res.render('users/index', { profiles:userProfiles });
}

module.exports.search = async (req, res, next) => {
    const filter = { profilePrivacy: { $ne: 'Hidden' } };
    const search = req.body.search;

    if (search) {
        if (search.city) filter.city = search.city;
        if (search.gender) filter.gender = search.gender;
        if (search.looking === 'Room') filter.lookingForRooms = 'Yes';
        else if (search.looking === 'Team Up') filter.lookingTeamUP = 'Yes';
    }

    const userProfiles = await UserProfile.find(filter);
    res.render('users/index', { profiles: userProfiles });
}

module.exports.renderCreateUserProfile = (req, res) => {
    res.render('users/userProfile');
}


module.exports.createUserProfile = async (req, res, next) => {
    const userProfile = new UserProfile(req.body.roommate);
    userProfile.images = req.files.map(f => ({ url: f.path, filename: f.filename }));
    userProfile.author = req.user._id;
    await userProfile.save();
    req.flash('success', 'Successfully made a New Profile!');
    res.redirect(`/userProfiles/${userProfile._id}`)
}


module.exports.showUserProfile = async (req, res,) => {
    const userProfile = await UserProfile.findById(req.params.id)
    const user = await User.findById(userProfile.author)
    if (!userProfile) {
        req.flash('error', 'Cannot find that Profile!');
        return res.redirect('/userProfiles');
    }
    res.render('users/show', { userProfile , user });
}


module.exports.renderUserProfileEditForm = async (req, res) => {
    const { id } = req.params;
    const userProfile = await UserProfile.findById(id)
    const user = await User.findById(userProfile.author)
    if (!userProfile) {
        req.flash('error', 'Cannot find that Profile!');
        return res.redirect('/users');
    }
    res.render('users/edit', { userProfile, user});
}


module.exports.updateUserProfile = async (req, res) => {
    const { id } = req.params;
    const userProfile = await UserProfile.findByIdAndUpdate(id, { ...req.body.roommate });
    const imgs = req.files.map(f => ({ url: f.path, filename: f.filename }));
    if(imgs.length){
        userProfile.images = [];
    }
    userProfile.images.push(...imgs);
    await userProfile.save();
    if (req.body.deleteImages) {
        for (let filename of req.body.deleteImages) {
            await cloudinary.uploader.destroy(filename);
        }
        await userProfile.updateOne({ $pull: { images: { filename: { $in: req.body.deleteImages } } } })
    }
    req.flash('success', 'Successfully Updated Profile!');
    res.redirect(`/userProfiles/${userProfile._id}`)
}


module.exports.userListings = async (req, res) => {
    const rooms = await Room.find({ "author": req.user._id });
    if (!rooms.length) {
    }
    res.render('users/listing', { rooms });
}


