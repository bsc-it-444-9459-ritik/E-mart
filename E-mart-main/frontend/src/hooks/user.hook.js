import { forgotPasswordApi, getCartItem, getUser, loginApi, logoutApi, registerApi, resetPasswordApi, updateProfile } from "@/assets/Api/user.api"
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query"
import { useNavigate } from "react-router-dom"
import { toast } from "sonner"

const getErrorMessage = (err, fallbackMessage) => {
    if (err?.response?.data?.message) {
        return err.response.data.message
    }

    if (err?.code === "ERR_NETWORK") {
        return "Backend server is not running. Please start the API server and try again."
    }

    if (err?.message) {
        return err.message
    }

    return fallbackMessage
}


export const useRegisterHook = ()=>{
    const navigate = useNavigate()
    return useMutation({
        mutationFn:registerApi,
        onSuccess:(data)=>{
            console.log(data)
             toast.success(data.message)
             navigate('/')
        },
        onError:(err)=>{
            toast.error(getErrorMessage(err, "Registration failed"))
        }
    })
}



export const useLoginHook = ()=>{
    const navigate = useNavigate()
    return useMutation({
        mutationFn:loginApi,
        onSuccess:(data)=>{
            console.log(data)
            toast.success(data.message)
            navigate('/')
        },
        onError:(err)=>{
            toast.error(getErrorMessage(err, "Login failed"))
        }
    })
}

export const useForgotPasswordHook = ()=>{
    return useMutation({
        mutationFn:forgotPasswordApi,
        onSuccess:(data)=>{
            toast.success(data.message)
        },
        onError:(err)=>{
            toast.error(getErrorMessage(err, "Failed to send reset email"))
        }
    })
}

export const useResetPasswordHook = ()=>{
    const navigate = useNavigate()
    return useMutation({
        mutationFn:resetPasswordApi,
        onSuccess:(data)=>{
            toast.success(data.message)
            navigate('/login')
        },
        onError:(err)=>{
            toast.error(getErrorMessage(err, "Failed to reset password"))
        }
    })
}

export const useLogoutHook = ()=>{
    const navigate = useNavigate()
    const  queryClient = useQueryClient()
    return useMutation({
        mutationFn:logoutApi,
        onSuccess:(data)=>{
            
            toast.success(data.message)
            queryClient.invalidateQueries({ queryKey:['getUser'] })
            navigate('/login')
        },
        onError:(err)=>{
            toast.error(getErrorMessage(err, "Logout failed"))
        }
    })
}



export const useUpdateProfileHook = ()=>{
    const queryClient = useQueryClient()
    return useMutation({
        mutationFn:updateProfile,
        onSuccess:(data)=>{
            toast.success(data.message)
            console.log(data)
            queryClient.invalidateQueries({ queryKey:['getUser'] })
        },
        onError:(err)=>{
            console.log(err)
        }
    })
}


export const useGetProfileHook = ()=>{
    return useQuery({
        queryFn:getUser,
        queryKey:['getUser'],
        retry:false,
        
    })
}

export const useGetUserCartItemHook = ()=>{
    return useQuery({
        queryFn:getCartItem,
        queryKey:['getCartItem'],
        retry:false,
        
    })
}
