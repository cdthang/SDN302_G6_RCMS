const Account = require('../model/accountModel');

const getAllProfiles = async () => {
    return Account.find().select('email role status profile createdAt updatedAt');
};

const getProfileById = async (id) => {
    return Account.findById(id).select('email role status profile createdAt updatedAt');
};

const updateProfileById = async (id, profileData) => {
    return Account.findByIdAndUpdate(
        id,
        { profile: profileData },
        {
            new: true,
            runValidators: true
        }
    ).select('email role status profile createdAt updatedAt');
};

const softDeleteProfileById = async (id) => {
    return Account.findByIdAndUpdate(
        id,
        { status: 'INACTIVE' },
        {
            new: true,
            runValidators: true
        }
    ).select('email role status profile createdAt updatedAt');
};

module.exports = {
    getAllProfiles,
    getProfileById,
    updateProfileById,
    softDeleteProfileById
};
