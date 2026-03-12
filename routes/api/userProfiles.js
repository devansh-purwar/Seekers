const express = require('express');
const router = express.Router();
const UserProfile = require('../../models/userProfile');
const catchAsync = require('../../utils/catchAsync');

router.get(
    '/',
    catchAsync(async (req, res) => {
        const { city, gender, looking } = req.query;
        const filter = { profilePrivacy: { $ne: 'Hidden' } };

        if (city) filter.city = city;
        if (gender) filter.gender = gender;
        if (looking === 'Room') filter.lookingForRooms = 'Yes';
        if (looking === 'Team Up') filter.lookingTeamUP = 'Yes';

        const profiles = await UserProfile.find(filter);
        res.json({ count: profiles.length, data: profiles });
    })
);

router.get(
    '/:id',
    catchAsync(async (req, res) => {
        const profile = await UserProfile.findById(req.params.id);
        if (!profile) {
            return res.status(404).json({ error: 'Profile not found' });
        }
        res.json({ data: profile });
    })
);

module.exports = router;
