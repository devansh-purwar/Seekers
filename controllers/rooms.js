const Room = require('../models/room');
const User = require('../models/user');
const UserProfile = require('../models/userProfile');
var ObjectId = require('mongodb').ObjectId;
const mbxGeocoding = require('@mapbox/mapbox-sdk/services/geocoding');
const mapBoxToken = process.env.MAPBOX_TOKEN;
const geocoder = mbxGeocoding({ accessToken: mapBoxToken });
const { cloudinary } = require('../cloudinary');

module.exports.index = async (req, res) => {
    const rooms = await Room.find({}).populate('authorProfile')
    res.render('rooms/index', { rooms })
}
module.exports.renderNewForm = async (req, res) => {
    const userProfile = await UserProfile.findOne({author:req.user._id});

    if(!userProfile){
        req.flash('error', 'You must have a profile to make a new listing!');
        return res.redirect('/userProfiles/new');
    }
    res.render('rooms/new');
}
module.exports.createRoom = async (req, res, next) => {
    const geoData = await geocoder.forwardGeocode({
        query: req.body.room.address,
        limit: 1
    }).send()
    const room = new Room(req.body.room);
    room.geometry = geoData.body.features[0].geometry;
    room.images = req.files.map(f => ({ url: f.path, filename: f.filename }));
    room.author = req.user._id;
    const userProfile = await UserProfile.findOne({author:req.user._id});
    room.authorProfile = userProfile._id;
    await room.save();
    req.flash('success', 'Successfully made a new room!');
    res.redirect(`/rooms/${room._id}`)
}
module.exports.showRoom = async (req, res) => {
    const room = await Room.findById(req.params.id);
    if (!room) {
        req.flash('error', 'Cannot find that room!');
        return res.redirect('/rooms');
    }
    const user = await User.findById(room.author);
    const userProfile = await UserProfile.findOne({ author: user._id });
    res.render('rooms/show', { room, userProfile, user });
}
module.exports.renderEditForm = async (req, res) => {
    const { id } = req.params;
    const room = await Room.findById(id)
    if (!room) {
        req.flash('error', 'Cannot find that room!');
        return res.redirect('/rooms');
    }
    res.render('rooms/edit', { room });
}
module.exports.updateRoom = async (req, res) => {
    const { id } = req.params;
    const room = await Room.findByIdAndUpdate(id, { ...req.body.room });
    const imgs = req.files.map(f => ({ url: f.path, filename: f.filename }));
    room.images.push(...imgs);
    await room.save();
    if (req.body.deleteImages) {
        for (let filename of req.body.deleteImages) {
            await cloudinary.uploader.destroy(filename);
        }
        await room.updateOne({ $pull: { images: { filename: { $in: req.body.deleteImages } } } })
    }
    req.flash('success', 'Successfully updated room!');
    res.redirect(`/rooms/${room._id}`)
}
module.exports.deleteRoom = async (req, res) => {
    const { id } = req.params;
    await Room.findByIdAndDelete(id);
    req.flash('success', 'Successfully deleted listing')
    res.redirect('/myListings');
}

module.exports.search = async (req, res) => {
    const search = req.body.search || {};
    const filter = {};

    if (search.city) filter.city = search.city;
    if (search.budget) filter.rent = { $lte: parseInt(search.budget) };

    const rooms = await Room.find(filter).populate('authorProfile');
    res.render('rooms/index', { rooms });
}