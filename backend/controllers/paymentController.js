// import razorpayInstance from "../config/razorpay.js";
// import { Payment } from "../models/paymentModel.js";
// import crypto from 'crypto'
// import { User } from "../models/userModel.js";


// export const createOrder = async (req, res) => {
//     try {
//         const { planId, amount, credits } = req.body;
//         if (!amount || !credits) {
//             return res.status(400).json({ message: "Invalid plan data" })
//         }

//         // Step 1: Create Razorpay order
//         const options = {
//             amount: Math.round(Number(amount) * 100), // convert to paise
//             currency: "INR",
//             receipt: `receipt_${Date.now()}`,
//         };

//         const razorpayOrder = await razorpayInstance.orders.create(options);
//         console.log("✅ Razorpay Order Created:", razorpayOrder);

//         await Payment.create({
//             userId: req.user._id,
//             planId,
//             amount,
//             credits,
//             razorpayOrderId:razorpayOrder.id,
//             status:"pending"
//         })
//         console.log(razorpayOrder)
//         return res.json(razorpayOrder)
//     } catch (error) {
//          return res.status(500).json({message:error.message})
//     }
// }

// // Verify Payment
// export const verifyPayment = async (req, res) => {
//   try {
//     const { razorpay_order_id, razorpay_payment_id, razorpay_signature } = req.body;
//     // const userId = req.user._id;

//     // ✅ Handle successful payment
//     const body = razorpay_order_id + "|" + razorpay_payment_id;
//     const expectedSignature = crypto
//       .createHmac("sha256", process.env.RAZORPAY_SECRET)
//       .update(body)
//       .digest("hex");

//     if (expectedSignature !== razorpay_signature) {
//        return res.status(400).json({message:"Invalid Payment Signature"})
//     }

//     const payment = await Payment.findOne({
//         razorpayOrderId:razorpay_order_id
//     })

//     if(!payment){
//         return res.status(400).json({message:"Payment not found"})
//     }
//     if(payment.status === "paid"){
//         return res.json({message:"Already processed"})
//     }

//     //update payment record
//     payment.status = "paid"
//     payment.razorpayPaymentId = razorpay_payment_id;
//     await payment.save()

//     //update user credits
//     const updateUser = await User.findByIdAndUpdate(
//     payment.userId,
//     {
//         $inc: { credits: payment.credits },
//         plan: payment.planId
//     },
//     { new: true }
// )
//     res.json({
//         success:true,
//         message:"Payment Verified and Credit added",
//         user:updateUser
//     })
//   } catch (error) {
//     console.error("❌ Error in verifyPayment:", error);
//     res.status(500).json({ success: false, message: error.message });
//   }
// };

import crypto from 'crypto'
import razorpayInstance from '../config/razorpay.js'
import { PLANS } from '../config/plan.js'
import { Payment } from '../models/paymentModel.js'
import { User } from '../models/userModel.js'

export const createOrder = async (req, res) => {
    try {
        const { planId } = req.body
        // price and credits come from the server, never from the browser
        const plan = PLANS[planId]
        if (!plan || plan.price <= 0) {
            return res.status(400).json({ message: 'Invalid plan' })
        }

        const order = await razorpayInstance.orders.create({
            amount: plan.price * 100,
            currency: 'INR',
            receipt: `receipt_${Date.now()}`
        })

        await Payment.create({
            userId: req.user._id,
            planId,
            amount: plan.price,
            credits: plan.credits,
            razorpayOrderId: order.id
        })

        return res.json(order)
    } catch (error) {
        console.log('createOrder error:', error)
        return res.status(500).json({ message: 'Could not create order' })
    }
}

export const verifyPayment = async (req, res) => {
    try {
        const { razorpay_order_id, razorpay_payment_id, razorpay_signature } = req.body

        const expected = crypto
            .createHmac('sha256', process.env.RAZORPAY_SECRET_KEY)
            .update(`${razorpay_order_id}|${razorpay_payment_id}`)
            .digest('hex')

        if (expected !== razorpay_signature) {
            return res.status(400).json({ message: 'Invalid Payment Signature' })
        }

        // marks it paid only once, so credits can't be added twice
        const payment = await Payment.findOneAndUpdate(
            { razorpayOrderId: razorpay_order_id, userId: req.user._id, status: 'pending' },
            { status: 'paid', razorpayPaymentId: razorpay_payment_id },
            { new: true }
        )
        if (!payment) {
            return res.status(400).json({ message: 'Payment not found or already processed' })
        }

        const user = await User.findByIdAndUpdate(
            payment.userId,
            { $inc: { credits: payment.credits }, plan: payment.planId },
            { new: true }
        )

        return res.json({ success: true, message: 'Payment Verified and Credit added', user })
    } catch (error) {
        console.log('verifyPayment error:', error)
        return res.status(500).json({ message: error.message })
    }
}