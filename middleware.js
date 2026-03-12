const { roomSchema, userProfileSchema } = require('./schemas.js');
const ExpressError = require('./utils/ExpressError');
const Room = require('./models/room');
const UserProfile = require('./models/userProfile');
const User = require('./models/user');
var ObjectId = require('mongodb').ObjectId;


module.exports.isUserVerified = async (req, res, next) => {
    const user = await User.findById(req.user._id);
    if (!user.isVerified) {
        req.flash('error', 'You must be verified first!');
        return res.redirect(`/`);
    }
    next();
}

module.exports.isLoggedIn = (req, res, next) => {
    if (!req.isAuthenticated()) {
        req.session.returnTo = req.originalUrl
        req.flash('error', 'You must be signed in first!');
        return res.redirect('/login');
    }
    next();
}

module.exports.validateRoom = (req, res, next) => {
    const { error } = roomSchema.validate(req.body);
    if (error) {
        const msg = error.details.map(el => el.message).join(',')
        throw new ExpressError(msg, 400)
    } else {
        next();
    }
}

module.exports.isAuthor = async (req, res, next) => {
    const { id } = req.params;
    const room = await Room.findById(id);
    if (!room.author.equals(req.user._id)) {
        req.flash('error', 'You do not have permission to do that!');
        return res.redirect(`/rooms/${id}`);
    }
    next();
}

module.exports.validateRoommate = (req, res, next) => {
    const { error } = userProfileSchema.validate(req.body);
    if (error) {
        const msg = error.details.map(el => el.message).join(',')
        throw new ExpressError(msg, 400)
    } else {
        next();
    }
}

module.exports.isUserProfileAuthor = async (req, res, next) => {
    const { id } = req.params;
    const profile = await UserProfile.findById(id);
    if (!profile.author.equals(req.user._id)) {
        req.flash('error', 'You do not have permission to do that!');
        return res.redirect(`/userProfiles/${id}`);
    }
    next();
}

module.exports.isUserProfileExist = async (req, res, next) => {
    const { id } = req.params;
    if (id) {
        if (!req.user) {
            next();
        } else {
            const profile = await UserProfile.findById(id);
            // if (!profile.author.equals(req.user._id)) {
            //     req.flash('error', 'You do not have permission to do that!');
            //     return res.redirect(`/userProfiles/${id}`);
            // }
            next();
        }
    } else {
        const profile = await UserProfile.find({ "author": req.user._id });
        if (profile.length && profile[0].author.equals(req.user._id)) {
            return res.redirect(`/userProfiles/${profile[0]._id.toString()}/edit`);
        }
        next();
    }
}