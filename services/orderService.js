const orderModel=require('../models/order')

exports.getOrderByUser=async(userId)=>{
    return await orderModel.find({userId})
}
exports.getOrderById=async(userId,orderId)=>{
    return await orderModel.find({orderId,userId})
}
