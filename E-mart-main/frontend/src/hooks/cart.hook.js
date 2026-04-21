import { addToCart, removeAllApi, removeFromCartApi, updateQuantityApi } from '@/assets/Api/cart.api'
import { useMutation, useQueryClient } from '@tanstack/react-query'
import { toast } from 'sonner'

export const useAddToCartHook = ()=>{
    const queryClient = useQueryClient()
    return useMutation({
        mutationFn:addToCart,
        onSuccess:async (data)=>{
            await queryClient.invalidateQueries({ queryKey:['getUser'] })
            await queryClient.invalidateQueries({ queryKey:['getCartItem'] })
            toast.success(data.message)
        },
        onError:(err)=>{
            console.log(err)
            toast.error(err?.response?.data?.message || 'Failed to add product to cart')
        }
    })
}


export const useUpdateQuantity=()=>{
    const queryClient = useQueryClient()
    return useMutation({
        mutationFn:updateQuantityApi,
        onSuccess:(data)=>{
            console.log(data)
            queryClient.invalidateQueries({ queryKey:['getCartItem'] })
            queryClient.invalidateQueries({ queryKey:['getUser'] })
            toast.success(data.message)
        },
        onError:(err)=>{
            console.log(err)
            toast.error(err?.response?.data?.message || 'Failed to update cart')
        }
    })
}


export const useRemoveCartItemHook = ()=>{
    const queryClient = useQueryClient()
    return useMutation({
        mutationFn:removeFromCartApi,
        onSuccess:(data)=>{
            toast.success(data.message)
            queryClient.invalidateQueries({ queryKey:['getCartItem'] })
            queryClient.invalidateQueries({ queryKey:['getUser'] })
        },
        onError:(err)=>{
            console.log(err)
            toast.error(err?.response?.data?.message || 'Failed to remove product from cart')
        }
    })
}

export const useClearCartHook = ()=>{
    const queryClient = useQueryClient()
    return useMutation({
        mutationFn:removeAllApi,
        onSuccess:(data)=>{
            toast.success(data.message)
             queryClient.invalidateQueries({ queryKey:['getCartItem'] })
             queryClient.invalidateQueries({ queryKey:['getUser'] })
        },
        onError:(err)=>{
            console.log(err)
            toast.error(err?.response?.data?.message || 'Failed to clear cart')
        }
    })
}
