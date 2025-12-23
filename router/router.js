const express = require('express');
const {
    getAllData,
    getOneData,
    addData,
    updateData,
    deleteData }=  require('../control/control')
const router = express.Router()

router.get('/get', getAllData);
router.get('/get/:id', getOneData);
router.post('/post', addData);
router.patch('/update/:id', updateData);
router.delete('/delete/:id', deleteData);


module.exports = router;