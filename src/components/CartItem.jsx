import React from "react";
import { useDispatch, useSelector } from "react-redux"; // 1. เพิ่ม useSelector เพื่อดูสต็อก
import {
  decreaseQuantity,
  increaseQuantity,
  removeFromCart,
} from "../redux/carts/actions";
import { addQuantity, removeQuantity } from "../redux/products/actions";
import { Plus, Minus, X } from "lucide-react";

const CartItem = ({ item }) => {
  const dispatch = useDispatch();

  // 2. ดึงข้อมูลสินค้าทั้งหมดจาก Store มาเช็คสต็อก
  const products = useSelector((state) => state.products);

  // 3. หาสินค้าตัวจริงในสต็อก เพื่อดูว่าเหลือ quantity (Available) เท่าไหร่
  const currentProduct = products.find((p) => p.id === item.id);

  // ถ้าหาไม่เจอ หรือสต็อกเป็น 0 ให้ถือว่า "ของหมด"
  const isOutOfStock = currentProduct ? currentProduct.quantity <= 0 : true;

  // ฟังก์ชันลดจำนวน (-)
  const handleDecreaseQuantity = () => {
    if (item.quantity > 1) {
      dispatch(decreaseQuantity(item.id));
      dispatch(addQuantity(item.id, 1)); // คืนสต็อก 1
    }
  };

  // ฟังก์ชันเพิ่มจำนวน (+)
  const handleIncreaseQuantity = () => {
    // เช็คอีกรอบเพื่อความชัวร์ (แม้ปุ่มจะ disable แล้ว)
    if (!isOutOfStock) {
      dispatch(increaseQuantity(item.id));
      dispatch(removeQuantity(item.id, 1)); // ตัดสต็อก 1
    }
  };

  // ฟังก์ชันลบทิ้ง (X)
  const handleRemoveItem = () => {
    dispatch(removeFromCart(item.id)); // ลบจากตะกร้า
    dispatch(addQuantity(item.id, item.quantity)); // คืนของทั้งหมดกลับสต็อก
  };

  return (
    <div className="card card-side bg-base-100 shadow-sm border border-base-200 mb-4 p-2 items-center">
      <figure className="w-24 h-24 flex-shrink-0 m-2">
        <img
          src={item.imageUrl}
          alt={item.name}
          className="w-full h-full object-cover rounded-xl"
        />
      </figure>

      <div className="card-body p-4 flex-row justify-between items-center w-full gap-4">
        <div className="flex-1">
          <h2 className="card-title text-lg">{item.name}</h2>
          <p className="text-sm text-base-content/70">
            Category: {item.category}
          </p>
          <p className="font-semibold mt-1">${item.price}</p>
          {/* (ทางเลือก) แสดงจำนวนคงเหลือให้เห็นในตะกร้าด้วยก็ได้ */}
          <p className="text-xs text-gray-500">
            Stock Left: {currentProduct ? currentProduct.quantity : 0}
          </p>
        </div>

        <div className="flex flex-col items-end gap-2">
          <div className="join border border-base-300">
            {/* ปุ่มลด (-) */}
            <button
              className="join-item btn btn-sm btn-ghost"
              onClick={handleDecreaseQuantity}
              disabled={item.quantity <= 1}
            >
              <Minus size={16} />
            </button>

            <button className="join-item btn btn-sm no-animation bg-base-100 hover:bg-base-100 cursor-default">
              {item.quantity}
            </button>

            {/* ปุ่มเพิ่ม (+) */}
            <button
              className="join-item btn btn-sm btn-ghost"
              onClick={handleIncreaseQuantity}
              disabled={isOutOfStock} // 4. ถ้าของหมด (isOutOfStock เป็น true) ปุ่มจะกดไม่ได้
            >
              <Plus size={16} />
            </button>
          </div>

          <div className="flex items-center gap-4">
            <span className="font-bold text-lg">
              ${(item.price * item.quantity).toLocaleString()}
            </span>

            {/* ปุ่มลบ (X) */}
            <button
              className="btn btn-ghost btn-xs btn-circle text-error"
              onClick={handleRemoveItem}
            >
              <X size={20} />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CartItem;
