const user = require('../models/models')

const getAllData = async(req,res)=>{
    try {
        const allData = await user.find()
        if(allData) res.json(allData)
        else res.json({msg:'No data in our database'})
    } catch (error) {
        console.log('error in route', error.message)
    }
}

const getOneData = async(req,res)=>{
    try {
        const getId = req.params.id
        const getData = await user.findOne({_id:getId})
        if (getData) res.json(getData)
        else res.json({msg:'no data in our database'})

    } catch (error) {
        console.log('error in route', error.message) 
    }
}

const addData = async(req,res) =>{
    try {
        const {username, email, password } = req.body;
        if (!username || !email || !password ) {
            return res.json({
            status:false,
            message:'data not valied'
            })
        }
        await user.create({
            username,
            email,
            password
        })
        res.json({
            username,
            email,
            password
        })

    //     const newUser = new user({
    //         username,email,password
    //     })
    //     await newUser.save()
    // 
    } 
    catch (error) {
        console.log('error in route', error.message)
        }
    }

const updateData = async(req,res)=>{
    try {
        const getID = req.params.id
        const update = req.body
        if (getID && update) {
            const updatedData = await user.findByIdAndUpdate(getID, update, {new:true})
            res.json(updatedData) 
        } else{
            res.json({
                status:false,
                message:'the update date not found'
                })
        }
    } catch (error) {
        console.log('error in route', error.message)
    }
    
}

const deleteData = async(req,res)=>{
    try {
        const getID = req.params.id
        const deletedData = await user.findByIdAndDelete(getID)
        res.json(deletedData)
    } 
    catch (error) {
        console.log('error in route', error.message)
    }
}

module.exports = {
    getAllData,
    getOneData,
    addData,
    updateData,
    deleteData,
}