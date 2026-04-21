import { ENV } from "../config/env.js";
import { stripe } from "../config/stripe.js";
import { Order } from "../model/order.model.js";
import { User } from "../model/user.model.js";

const isValidHttpUrl = (value) => {
    if (!value || typeof value !== "string") return false;

    try {
        const parsed = new URL(value);
        return parsed.protocol === "http:" || parsed.protocol === "https:";
    } catch {
        return false;
    }
};

export const createCheckoutSession = async(req ,res)=>{
    try {
        const {products} = req.body;
        const userId = req.userId;

        if(!userId){
            return res.status(401).json({
                message:"User not authenticated"
            })
        }

        if(!ENV.CLIENT_URL){
            return res.status(500).json({
                message:"CLIENT_URL is not configured"
            })
        }

        if(!Array.isArray(products) || products.length === 0){
            return res.status(400).json({
                message:"empty products"
            })
        }

        let totalAmount = 0

        const lineItem = products.map((product)=>{
            const productDetails = product?.product
            const quantity = Number(product?.quantity) || 1
            const amount = Math.round((Number(productDetails?.price) || 0) * 100)

            if(!productDetails?._id || !productDetails?.name || amount <= 0){
                throw new Error("Invalid product details for checkout")
            }

            totalAmount += amount * quantity;

            const productData = {
                name:productDetails.name
            }

            if(isValidHttpUrl(productDetails.image)){
                productData.images = [productDetails.image]
            }

            return {
                price_data:{
                    currency:"usd",
                    product_data:productData,
                    unit_amount:amount
                },
                quantity
            }
        })

// localhost:5173
        const session = await stripe.checkout.sessions.create({
            payment_method_types:['card'],
            line_items:lineItem,
            mode:'payment',
            success_url:`${ENV.CLIENT_URL}/purchase?session_id={CHECKOUT_SESSION_ID}`,
            cancel_url:`${ENV.CLIENT_URL}/purchase/cancel`,

            metadata:{
                userId:userId.toString(),
                products:JSON.stringify(
                    products.map((p)=>({
                        id:p.product._id,
                        quantity:Number(p.quantity) || 1,
                        price:p.product.price
                    }))
                )
            }
        })


        return res.status(201).json({
            id:session.id,
            totalAmount:totalAmount/100,
            url:session.url
        })
    } catch (error) {
        console.log(`error from create checkout session , ${error}`)
        return res.status(500).json({
            message:error?.message || "Internal server error"
        })
    }
}


export const checkoutSuccess=async(req,res)=>{
    try {
        const {sessionId} = req.body;
        if(!sessionId){
            return res.status(401).json({
                message:"SessionId not found"
            })
        }

        const existinOrder = await Order.findOne({stripeSessionId:sessionId})
        if(existinOrder){

            return res.status(200).json({
                message:"Payment already processed"
            })
        }

        const session = await stripe.checkout.sessions.retrieve(sessionId)
        const metadata = session?.metadata || {}

        if(session.payment_status==='paid'){
            if(!metadata.userId || !metadata.products){
                return res.status(400).json({
                    message:"Payment metadata is incomplete"
                })
            }

            const products = JSON.parse(metadata.products)

            const newOrder =  new Order({
                user:metadata.userId,
                products:products.map((product)=>({
                    product:product.id,
                    quantity:product.quantity,
                    price:product.price
                })),
                totalAmount:session.amount_total/100,
                stripeSessionId:sessionId
            })

            await newOrder.save()

            await User.findByIdAndUpdate(
                metadata.userId,{
                    $set:{cartItem:[]}
                }
            )

            return res.status(201).json({
                message:"Payment completed"
            })
        }

        return res.status(401).json({
            message:"Payment not completed"
        })

    } catch (error) {

        console.log(`error from checkout success, ${error}`)
        return res.status(500).json({
            message:error?.message || "Internal server error"
        })
    }
}
