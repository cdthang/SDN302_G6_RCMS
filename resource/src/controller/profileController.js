const mongoose = require('mongoose');
const profileService = require('../service/profileService');

const isValidObjectId = (id) => mongoose.Types.ObjectId.isValid(id);

const getAllProfiles = async (req, res) => {
    try {
        const profiles = await profileService.getAllProfiles();

        return res.status(200).json({
            message: 'Lay danh sach ho so thanh cong',
            data: profiles
        });
    } catch (error) {
        return res.status(500).json({
            message: 'Loi server',
            error: error.message
        });
    }
};

const getProfileById = async (req, res) => {
    try {
        const { id } = req.params;

        if (!isValidObjectId(id)) {
            return res.status(400).json({
                message: 'Id khong hop le'
            });
        }

        const profile = await profileService.getProfileById(id);

        if (!profile) {
            return res.status(404).json({
                message: 'Khong tim thay ho so'
            });
        }

        return res.status(200).json({
            message: 'Lay chi tiet ho so thanh cong',
            data: profile
        });
    } catch (error) {
        return res.status(500).json({
            message: 'Loi server',
            error: error.message
        });
    }
};

const updateProfile = async (req, res) => {
    try {
        const { id } = req.params;

        if (!isValidObjectId(id)) {
            return res.status(400).json({
                message: 'Id khong hop le'
            });
        }

        const updatedProfile = await profileService.updateProfileById(id, req.body);

        if (!updatedProfile) {
            return res.status(404).json({
                message: 'Khong tim thay ho so'
            });
        }

        return res.status(200).json({
            message: 'Cap nhat ho so thanh cong',
            data: updatedProfile
        });
    } catch (error) {
        return res.status(500).json({
            message: 'Loi server',
            error: error.message
        });
    }
};

const deleteProfile = async (req, res) => {
    try {
        const { id } = req.params;

        if (!isValidObjectId(id)) {
            return res.status(400).json({
                message: 'Id khong hop le'
            });
        }

        const deletedProfile = await profileService.softDeleteProfileById(id);

        if (!deletedProfile) {
            return res.status(404).json({
                message: 'Khong tim thay ho so'
            });
        }

        return res.status(200).json({
            message: 'Cap nhat trang thai ho so thanh INACTIVE thanh cong',
            data: deletedProfile
        });
    } catch (error) {
        return res.status(500).json({
            message: 'Loi server',
            error: error.message
        });
    }
};

module.exports = {
    getAllProfiles,
    getProfileById,
    updateProfile,
    deleteProfile
};
