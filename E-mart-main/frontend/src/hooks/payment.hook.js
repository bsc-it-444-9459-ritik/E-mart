import { createPaymentApi, createSuccessApi } from '@/assets/Api/payment.api'
import { useMutation, useQueryClient } from '@tanstack/react-query'
import { toast } from 'sonner'


export const useCreatePaymentHook = ()=>{
    return useMutation({
        mutationFn:createPaymentApi,
        onSuccess:(data)=>{
            console.log(data)
            window.location.href=data.url
        },
        onError:(err)=>{
            console.log(err)
            toast.error(err?.response?.data?.message || 'Failed to start checkout')
        }
    })
}


export const useCreateSuccessHook = ()=>{
    const queryClient = useQueryClient()
    return useMutation({
        mutationFn:createSuccessApi,
        onSuccess:(data)=>{
            queryClient.invalidateQueries({ queryKey:['getCartItem'] })
            queryClient.invalidateQueries({ queryKey:['getUser'] })
            toast.success(data.message)
        },
        onError:(err)=>{
            console.log(err)
            toast.error(err?.response?.data?.message || 'Failed to confirm payment')
        }
    })
}
