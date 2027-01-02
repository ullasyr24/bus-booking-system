const Bus = require('../models/bus');
const { Op } = require('sequelize');

// POST - Add bus
exports.addBus = async (req, res) => {
    try {
        const {
            busNumber,
            totalSeats,
            availableSeats
        } = req.body;

        const bus = await Bus.create({
            busNumber,
            totalSeats,
            availableSeats
        });

        res.status(201).json({
            message: 'Bus added successfully',
            bus
        });

    } catch (error) {
        res.status(500).json({
            message: error.message
        });
    }
};

// GET - Available buses
exports.getAvailableBuses = async (req, res) => {
    try {
        const seats = Number(req.params.seats);

        const buses = await Bus.findAll({
            where: {
                availableSeats: {
                    [Op.gte]: seats
                }
            }
        });

        res.status(200).json(buses);

    } catch (error) {
        res.status(500).json({
            message: error.message
        });
    }
};