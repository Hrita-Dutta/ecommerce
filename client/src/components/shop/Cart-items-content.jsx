import { deleteCartItems, updateCartQuantity } from "@/store/shop/cart-slice";
import { Button } from "@base-ui/react";
import { Minus, Plus, Trash } from "lucide-react";
import React, { use } from "react";
import { useDispatch, useSelector } from "react-redux";
import { toast } from "../ui/toast";

const UserCartItemsContent = ({ cartItem }) => {
  const { user } = useSelector((state) => state.auth);
  const dispatch = useDispatch();

  // cart item delete handle
  function handleCartItemDelete(getCartItem) {
    dispatch(
      deleteCartItems({ userId: user?.id, productId: getCartItem.productId }),
    ).then((data) => {
      if (data?.payload?.success) {
        toast.add({
          title: "Cart item is deleted successfully",
        });
      }
    });
  }

  function handleUpdateQuantity(getCartItem, typeOfAction) {
    dispatch(
      updateCartQuantity({
        userId: user?.id,
        productId: getCartItem.productId,
        quantity:
          typeOfAction === "plus"
            ? getCartItem?.quantity + 1
            : getCartItem?.quantity - 1,
      }),
    ).then((data) => {
      if (data?.payload?.success) {
        toast.add({
          title: "Cart item is updated successfully",
        });
      }
    });
  }

  return (
    <div className="flex items-center space-x-4">
      {/* image / left section */}
      <img
        src={cartItem?.image}
        alt={cartItem?.title}
        className="w-20 h-20 rounded object-cover"
      />
      {/* middle section */}
      <div className="flex-1 ">
        <h3 className="font-extrabold">{cartItem?.title}</h3>
        <div className="flex items-center mt-1 gap-2">
          {/* Minus button  */}
          <Button
            onClick={() => handleUpdateQuantity(cartItem, "minus")}
            className="h-6 w-8 rounded-full flex items-center justify-center border border-gray-200"
            variant="outline"
            size="icon"
            disabled={cartItem.quantity === 1}
          >
            <Minus className="w-4 h-4" />
            <span className="sr-only">Decrease</span>
          </Button>

          {/* quantity section */}
          <span className="font-semibold">{cartItem?.quantity}</span>

          {/* Plus button  */}
          <Button
            onClick={() => handleUpdateQuantity(cartItem, "plus")}
            className="h-6 w-8 rounded-full flex items-center justify-center border border-gray-200"
            variant="outline"
            size="icon"
          >
            <Plus className="w-4 h-4" />
            <span className="sr-only">Increase</span>
          </Button>
        </div>
      </div>
      {/* left section  */}
      <div className="flex flex-col items-end">
        {/* sale price or actual price display */}
        <p className="font-semibold">
          $
          {(
            (cartItem?.salePrice > 0 ? cartItem?.salePrice : cartItem?.price) *
            cartItem?.quantity
          ).toFixed(2)}
        </p>
        {/* Delete cart item section */}
        <Trash
          onClick={() => handleCartItemDelete(cartItem)}
          className="curson-pointer mt-1 "
          size={20}
        />
      </div>
    </div>
  );
};

export default UserCartItemsContent;
