import { Spinner } from "@/components/ui/spinner";
import { useClearCartHook, useRemoveCartItemHook, useUpdateQuantity } from "@/hooks/cart.hook";
import { useCreatePaymentHook } from "@/hooks/payment.hook";
import { useGetUserCartItemHook } from "@/hooks/user.hook";

const CartPage = () => {
  const { data: cartItems = [], isLoading, error } = useGetUserCartItemHook();
  const { mutate: updateQuantity, isPending: isUpdatingQuantity } = useUpdateQuantity();
  const { mutate: removeCartItem, isPending: isRemovingItem } = useRemoveCartItemHook();
  const { mutate: clearCart, isPending: isClearingCart } = useClearCartHook();
  const { mutate: createPayment, isPending: isCheckoutPending } = useCreatePaymentHook();

  const totalAmount = cartItems.reduce((total, item) => {
    return total + ((item?.product?.price || 0) * item.quantity);
  }, 0);

  const handleProceedToCheckout = () => {
    if (cartItems.length === 0) return;
    createPayment(cartItems);
  };

  if (isLoading) {
    return (
      <div className="min-h-screen bg-white flex items-center justify-center">
        <Spinner />
      </div>
    );
  }

  if (error) {
    return (
      <div className="min-h-screen bg-white flex items-center justify-center text-gray-600">
        Error loading cart
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-white">
      <div className="max-w-6xl mx-auto px-6 py-12">
        <div className="flex items-center justify-between mb-8">
          <div>
            <h1 className="text-3xl font-bold text-gray-900">Your Cart</h1>
            <p className="text-sm text-gray-600 mt-1">
              {cartItems.length} item{cartItems.length === 1 ? "" : "s"} in your cart
            </p>
          </div>

          {cartItems.length > 0 && (
            <button
              onClick={() => clearCart()}
              disabled={isClearingCart}
              className="px-4 py-2 border border-gray-300 rounded-md text-sm font-medium text-gray-700 hover:bg-gray-50 disabled:opacity-50"
            >
              Clear Cart
            </button>
          )}
        </div>

        {cartItems.length === 0 ? (
          <div className="border border-gray-200 rounded-lg p-10 text-center text-gray-600">
            Your cart is empty
          </div>
        ) : (
          <div className="grid grid-cols-1 lg:grid-cols-[1fr_320px] gap-8">
            <div className="space-y-4">
              {cartItems.map((item) => (
                <div
                  key={item.product?._id}
                  className="border border-gray-200 rounded-lg p-4 flex flex-col sm:flex-row gap-4"
                >
                  <div className="w-full sm:w-32 h-32 bg-gray-50 rounded-lg overflow-hidden flex items-center justify-center">
                    {item.product?.image ? (
                      <img
                        src={item.product.image}
                        alt={item.product?.name}
                        className="w-full h-full object-contain"
                      />
                    ) : (
                      <span className="text-sm text-gray-400">No image</span>
                    )}
                  </div>

                  <div className="flex-1 flex flex-col justify-between gap-4">
                    <div>
                      <p className="text-sm uppercase tracking-wide text-gray-500">
                        {item.product?.category}
                      </p>
                      <h2 className="text-xl font-semibold text-gray-900">
                        {item.product?.name}
                      </h2>
                      <p className="text-lg font-bold text-gray-900 mt-2">
                        ${item.product?.price}
                      </p>
                    </div>

                    <div className="flex flex-wrap items-center gap-3">
                      <div className="flex items-center border border-gray-300 rounded-md overflow-hidden">
                        <button
                          onClick={() =>
                            updateQuantity({ productId: item.product?._id, operation: "decrease" })
                          }
                          disabled={isUpdatingQuantity}
                          className="px-4 py-2 text-lg text-gray-700 hover:bg-gray-50 disabled:opacity-50"
                        >
                          -
                        </button>
                        <span className="px-4 py-2 text-sm font-medium text-gray-900">
                          {item.quantity}
                        </span>
                        <button
                          onClick={() =>
                            updateQuantity({ productId: item.product?._id, operation: "increase" })
                          }
                          disabled={isUpdatingQuantity}
                          className="px-4 py-2 text-lg text-gray-700 hover:bg-gray-50 disabled:opacity-50"
                        >
                          +
                        </button>
                      </div>

                      <button
                        onClick={() => removeCartItem({ productId: item.product?._id })}
                        disabled={isRemovingItem}
                        className="px-4 py-2 text-sm font-medium text-red-600 border border-red-200 rounded-md hover:bg-red-50 disabled:opacity-50"
                      >
                        Remove
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            <div className="border border-gray-200 rounded-lg p-6 h-fit">
              <h2 className="text-lg font-semibold text-gray-900 mb-4">Order Summary</h2>
              <div className="flex items-center justify-between text-sm text-gray-600 mb-3">
                <span>Items</span>
                <span>{cartItems.length}</span>
              </div>
              <div className="flex items-center justify-between text-sm text-gray-600 mb-6">
                <span>Total</span>
                <span className="text-lg font-bold text-gray-900">${totalAmount}</span>
              </div>
              <button
                onClick={handleProceedToCheckout}
                disabled={isCheckoutPending || cartItems.length === 0}
                className="w-full px-4 py-3 bg-gray-900 hover:bg-gray-800 text-white text-sm font-medium rounded-md transition-colors disabled:opacity-50 flex items-center justify-center"
              >
                {isCheckoutPending ? <Spinner /> : "Proceed to Checkout"}
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default CartPage;
