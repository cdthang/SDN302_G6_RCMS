const mongoose = require('mongoose');
const accountService = require('../service/accountService');

const isValidObjectId = (id) => mongoose.Types.ObjectId.isValid(id);

const getAllAccounts = async (req, res) => {
    try {
        const accounts = await accountService.getAllAccounts();

        return res.status(200).json({
            message: 'Lay danh sach tai khoan thanh cong',
            data: accounts
        });
    } catch (error) {
        return res.status(500).json({
            message: 'Loi server',
            error: error.message
        });
    }
};

const getAccountById = async (req, res) => {
    try {
        const { id } = req.params;

        if (!isValidObjectId(id)) {
            return res.status(400).json({
                message: 'Id khong hop le'
            });
        }

        const account = await accountService.getAccountById(id);

        if (!account) {
            return res.status(404).json({
                message: 'Khong tim thay tai khoan'
            });
        }

        return res.status(200).json({
            message: 'Lay chi tiet tai khoan thanh cong',
            data: account
        });
    } catch (error) {
        return res.status(500).json({
            message: 'Loi server',
            error: error.message
        });
    }
};

const updateAccount = async (req, res) => {
    try {
        const { id } = req.params;

        if (!isValidObjectId(id)) {
            return res.status(400).json({
                message: 'Id khong hop le'
            });
        }

        const updatedAccount = await accountService.updateAccountById(id, req.body);

        if (!updatedAccount) {
            return res.status(404).json({
                message: 'Khong tim thay tai khoan'
            });
        }

        return res.status(200).json({
            message: 'Cap nhat tai khoan thanh cong',
            data: updatedAccount
        });
    } catch (error) {
        return res.status(500).json({
            message: 'Loi server',
            error: error.message
        });
    }
};

const deleteAccount = async (req, res) => {
    try {
        const { id } = req.params;

        if (!isValidObjectId(id)) {
            return res.status(400).json({
                message: 'Id khong hop le'
            });
        }

        const deletedAccount = await accountService.softDeleteAccountById(id);

        if (!deletedAccount) {
            return res.status(404).json({
                message: 'Khong tim thay tai khoan'
            });
        }

        return res.status(200).json({
            message: 'Cap nhat trang thai tai khoan thanh INACTIVE thanh cong',
            data: deletedAccount
        });
    } catch (error) {
        return res.status(500).json({
            message: 'Loi server',
            error: error.message
        });
    }
};

module.exports = {
    getAllAccounts,
    getAccountById,
    updateAccount,
    deleteAccount
};
