const Account = require('../model/accountModel');

const getAllAccounts = async () => {
    return Account.find().sort({ createdAt: -1 });
};

const getAccountById = async (id) => {
    return Account.findById(id);
};

const updateAccountById = async (id, updateData) => {
    return Account.findByIdAndUpdate(id, updateData, {
        new: true,
        runValidators: true
    });
};

const softDeleteAccountById = async (id) => {
    return Account.findByIdAndUpdate(
        id,
        { status: 'INACTIVE' },
        {
            new: true,
            runValidators: true
        }
    );
};

module.exports = {
    getAllAccounts,
    getAccountById,
    updateAccountById,
    softDeleteAccountById
};
