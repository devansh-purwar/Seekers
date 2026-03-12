const express = require('express');
const router = express.Router();
const Room = require('../../models/room');
const catchAsync = require('../../utils/catchAsync');

router.get(
    '/',
    catchAsync(async (req, res) => {
        const { city, maxBudget } = req.query;
        const filter = {};
        if (city) filter.city = city;
        if (maxBudget) filter.rent = { $lte: parseInt(maxBudget) };

        const rooms = await Room.find(filter).populate('authorProfile');
        res.json({ count: rooms.length, data: rooms });
    })
);

router.get(
    '/:id',
    catchAsync(async (req, res) => {
        const room = await Room.findById(req.params.id).populate('authorProfile');
        if (!room) {
            return res.status(404).json({ error: 'Room not found' });
        }
        res.json({ data: room });
    })
);

module.exports = router;
