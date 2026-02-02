import { useForm } from "react-hook-form";
import { useDispatch } from "react-redux";
import { addProduct } from "../redux/products/actions";
const AddProductForm = () => {
  const dispatch = useDispatch();
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm({
    defaultValues: {
      title: "",
      category: "",
      imageUrl: "",
      price: "",
      available: "",
    },
  });

  const onSubmit = (data) => {
    dispatch(addProduct(data));
    reset();
  };

  const inputClasses =
    "w-full bg-[#f3f4f6] border border-gray-200 rounded p-2 text-gray-800 focus:ring-1 focus:ring-indigo-500 outline-none text-sm";
  const labelClasses = "block text-gray-500 text-xs mb-1 font-medium";
  const errorClasses = "text-red-500 text-[10px] mt-1 flex items-center gap-1";

  return (
    <div className="bg-white rounded-lg p-6 shadow-xl w-full max-w-[320px] sticky top-20 border border-gray-100">
      <h2 className="text-gray-400 text-lg font-bold text-center mb-6 uppercase tracking-tight">
        Add New Product
      </h2>

      <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
        <div>
          <label className={labelClasses}>Product Name</label>
          <input
            {...register("title", { required: "กรุณาระบุชื่อสินค้า" })}
            type="text"
            className={inputClasses}
          />
          {errors.title && (
            <p className={errorClasses}>
              <AlertCircle size={10} /> {errors.title.message}
            </p>
          )}
        </div>

        <div>
          <label className={labelClasses}>Category</label>
          <select
            {...register("category", { required: "กรุณาเลือกหมวดหมู่" })}
            className={inputClasses}
          >
            <option value="">Select a category</option>
            <option value="Electronics">Electronics</option>
            <option value="Appliances">Appliances</option>
            <option value="Footwear">Footwear</option>
            <option value="Accessories">Accessories</option>
          </select>
        </div>

        <div>
          <label className={labelClasses}>Image Url</label>
          <input
            {...register("imageUrl", { required: "กรุณาระบุ URL" })}
            type="text"
            className={inputClasses}
          />
        </div>

        <div className="flex gap-4">
          <div className="flex-1">
            <label className={labelClasses}>Price</label>
            <input
              {...register("price", { required: true })}
              type="number"
              className={inputClasses}
            />
          </div>
          <div className="flex-1">
            <label className={labelClasses}>Quantity</label>
            <input
              {...register("available", { required: true })}
              type="number"
              className={inputClasses}
            />
          </div>
        </div>

        <button
          type="submit"
          className="w-full bg-indigo-600 hover:bg-indigo-700 text-white text-sm font-medium py-2.5 rounded transition-colors mt-4 shadow-md"
        >
          Add Product
        </button>
      </form>
    </div>
  );
};

export default AddProductForm;
