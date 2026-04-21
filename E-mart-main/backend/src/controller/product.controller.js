import cloudinary from "../config/cloudinary.js";
import { redis } from "../config/redis.js";
import { Product } from "../model/product.model.js";
import mongoose from "mongoose";

const escapeRegex = (value = "") => value.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");

const normalizeCategory = (value = "") => {
    const normalizedValue = value.trim().toLowerCase();

    if (normalizedValue === "men" || normalizedValue === "mens") return "Mens";
    if (normalizedValue === "women" || normalizedValue === "womens") return "Womens";
    if (normalizedValue === "kid" || normalizedValue === "kids") return "Kids";

    return value.trim();
};

const getCategoryFilterValues = (value = "") => {
    const normalizedValue = normalizeCategory(value);

    if (normalizedValue === "Womens") return ["Womens", "Women"];
    return normalizedValue ? [normalizedValue] : [];
};

const clearProductCache = async () => {
    try {
        const keys = await redis.keys("products:*")

        if (keys.length > 0) {
            await redis.del(...keys)
        }
    } catch (error) {
        console.log(`redis cache clear failed: ${error}`)
    }
}

const getCachedProducts = async (cacheKey) => {
    const cached = await redis.get(cacheKey)
    return cached ? (typeof cached === 'string' ? JSON.parse(cached) : cached) : null
}

const setCachedProducts = async (cacheKey, payload) => {
    await redis.set(cacheKey, JSON.stringify(payload), { ex: 600 })
}

export const createProduct = async(req ,res)=>{
    try {
        const {name, description, price, category} = req.body;
        const normalizedCategory = normalizeCategory(category);

        if(!name || !description || !price || !normalizedCategory){
            return res.status(401).json({
                message:"Please provide all the details"
            })
        }
        let imageUrl =''
        if(req.file){
             const base64 = `data:${req.file.mimetype};base64,${req.file.buffer.toString('base64')}`

             const uploadRes = await cloudinary.uploader.upload(base64,{
                folder:"Product"
             })

             imageUrl  =uploadRes.secure_url
        }

        const product = await Product.create({
            name,
            category:normalizedCategory,
            price,
            description,
            image:imageUrl
        })

        await clearProductCache()

        return res.status(201).json(product)

    } catch (error) {
        console.log(error,"From create product controller")
        return res.status(500).json({ message: "Internal server error" })
    }
}



export const getProductController = async(req,res)=>{
    try {
        const page = parseInt(req.query.page ??"1", 10)
        const limit = parseInt(req.query.limit?? "20",10)
        const skip = (page-1 )*limit


        // skip ka use isliye kiya let's say user abhi first page par hai toh 
        // skip on first page,page =1 
        // let's say user abhi first page par hai toh usko sirf 20 product he show hongey lekin ab user shift ho gaya next page par toh ab usko previous page par job bhi product woh ho nhi hongey unko hum skip kar denge
        // ab user hai page 2 par toh pehle 20 products skip ho jaayenge aur next 20 producst show hongey


        // page 1 par sirf 20 products show honge
        // page 2 par next 20 producst show hongey uar pehle k 20 products skip ho jaayenge
        // then page 3 par next 20 products show hongey and past k 40 products skip ho jaayenge
        // and so on...

        const {search, category, minPrice, maxPrice} = req.query
        const normalizedSearch = search?.trim() || ""
        const normalizedCategory = normalizeCategory(category || "")

        const mongoQuery = {}

        if(normalizedSearch){
            const searchRegex = new RegExp(escapeRegex(normalizedSearch), "i")
            mongoQuery.$or=[
                {name:searchRegex},
                {description:searchRegex},
                {category:searchRegex}
            ]
        }

        if(normalizedCategory){
            const categoryValues = getCategoryFilterValues(normalizedCategory)
            mongoQuery.category = categoryValues.length > 1 ? { $in: categoryValues } : normalizedCategory
        }
        
        if(minPrice || maxPrice){
            mongoQuery.price={}

            if(minPrice) mongoQuery.price.$gte = Number(minPrice)
            if(maxPrice) mongoQuery.price.$lte = Number(maxPrice)
        }

        // cache key based par filter and pagination lagana hai 


        const cacheKey = `products:${JSON.stringify({
            page,
            limit,
            search:normalizedSearch,
            category:normalizedCategory,
            minPrice:minPrice??"",
            maxPrice:maxPrice??""
        })}`


        const cached = await getCachedProducts(cacheKey)

        if(cached){
            return res.status(200).json({fromCached:true, ...cached})
        }


        const [item, total]=await Promise.all([
            Product.find(mongoQuery).skip(skip).limit(limit).lean(),
            Product.countDocuments(mongoQuery)
        ])


        if(!item || item.length===0){
            const emptyPayload={
                products:[],
                page,
                limit,
                total:0,
                hasMore:false,
                appliedFilters:{
                    search:normalizedSearch,
                    category:normalizedCategory,
                    minPrice,
                    maxPrice
                }
            }

            await setCachedProducts(cacheKey, emptyPayload)
            return res.status(200).json({fromCached:false, ...emptyPayload})
        }


        // calculate pages

        const totalPages = Math.ceil(total/limit)
        const hasMore = page < totalPages

        const payload={
            products:item,
            page,
            limit,
            total,
            totalPages,
            hasMore,
            appliedFilters:{
                search:normalizedSearch,
                category:normalizedCategory,
                minPrice,
                maxPrice
            }
        }


        await setCachedProducts(cacheKey, payload)


        return res.status(200).json({fromCached:false, ...payload})



    } catch (error) {
        console.log(`error from getPRoduct controller, ${error}`)
        return res.status(500).json({ message: "Internal server error" })
    }
}




export const getFeatureProduct=async(req,res)=>{
    try {
        const featuredProducts = await Product.find({isFeatured:true})

        if(!featuredProducts){
            return res.status(401).json({
                message:"No products found"
            })
        }



        return res.status(200).json(featuredProducts)
    } catch (error) {
        console.log(`error from get feature product`)
        return res.status(500).json({ message: "Internal server error" })
    }
}

export const toggleFeatureProducts = async (req, res) => {
  try {
    const product = await Product.findById(req.params.id)

    if (!product) {
      return res.status(404).json({ message: "Product not found" })
    }

    product.isFeatured = !product.isFeatured
    await product.save()

    return res.status(200).json({
      message: "Product toggled successfully",
      product
    })
  } catch (error) {
    console.log("toggle error:", error)
    res.status(500).json({ message: "Server error" })
  }
}




export const deleteProduct = async(req,res)=>{
    try {
        const productId = req.params.id;

        const product = await Product.findById(productId)

        if(!product){
            return res.status(401).json({
                message:"Product not found"
            })
        }

        if(product.image){
            const publicId  = product.image.split("/").pop().split(".")[0]
            try {
                await cloudinary.uploader.destroy(`Product/${publicId}`)
                console.log(`cloudinary imge delted`)
            } catch (error) {
                console.log(`error from deleting image, ${error
                    }`)
            }
        }



        await Product.findByIdAndDelete(req.params.id)

        await clearProductCache()


        return res.status(201).json({
            message:"Product delted succesfully"
        })
    } catch (error) {
        console.log(`error from delte PRoduct`)
        return res.status(500).json({ message: "Internal server error" })
    }
}


export const getSingleProduct = async(req,res)=>{
    try {
        const productId = req.params.id
        if (!mongoose.Types.ObjectId.isValid(productId)) {
            return res.status(400).json({
                message:"Invalid product id"
            })
        }

        const product = await  Product.findById(productId)

        if(!product){
            return res.status(404).json({
                message:"Product not found"
            })
        }

        return res.status(200).json(product)
    } catch (error) {
        console.log(`error from get single Product, ${error}`)
        return res.status(500).json({ message: "Internal server error" })
    }
}
