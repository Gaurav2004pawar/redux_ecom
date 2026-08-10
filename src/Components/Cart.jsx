
import React, { useState, useEffect } from "react";
import { useSelector, useDispatch } from "react-redux";

import {
    removeFromCart,
    increaseQuantity,
    decreaseQuantity,
    setQuantity,
} from "../Features/ShopCart/cartSlice";
import { useNavigate } from "react-router-dom";

const Cart = () => {
    const navigate = useNavigate();
    const dispatch = useDispatch();
    const cart = useSelector((state) => state.cart.items);
    const [quantityInputs, setQuantityInputs] = useState({});

    const handleCheckout = () => { 
        alert("Payment successfully!");
        navigate('/')
     };

    useEffect(() => {
        const initialQuantities = cart.reduce((acc, item) => {
            acc[item.id] = item.quantity;
            return acc;
        }, {});
        setQuantityInputs(initialQuantities);
    }, [cart]);

    const total = cart.reduce((sum, item) => sum + item.price * item.quantity, 0);

    return (

        <div className="min-h-screen bg-gray-100 p-3 sm:p-5 md:p-6">

            <div className="max-w-6xl mx-auto">

                {/* Cart Heading */}
                <h1 className="text-2xl sm:text-3xl font-bold text-center mb-5 sm:mb-8">
                    Shopping Cart
                </h1>

                <div className="grid grid-cols-1 lg:grid-cols-3 gap-5 lg:gap-8">

                    {/* Cart Products */}
                    <div className="lg:col-span-2">

                        {cart.length === 0 ? (
                            <div className="bg-white p-6 sm:p-8 text-center rounded-lg shadow">
                                <h2 className="text-lg sm:text-xl font-semibold">
                                    Your cart is empty
                                </h2>
                            </div>
                        ) : (
                            cart.map((item) => (
                                <div
                                    key={item.id}
                                    className="bg-white p-3 sm:p-4 mb-4 rounded-lg shadow"
                                >

                                    {/* Product Information */}
                                    <div className="flex gap-3 sm:gap-5">

                                        {/* Image */}
                                        <div className="w-20 h-20 sm:w-28 sm:h-28 flex-shrink-0">
                                            <img
                                                src={item.image}
                                                alt={item.title || item.name}
                                                className="w-full h-full object-contain rounded"
                                            />
                                        </div>

                                        {/* Product Details */}
                                        <div className="flex-1 min-w-0">

                                            <h2 className="text-sm sm:text-lg font-semibold line-clamp-2">
                                                {item.title || item.name}
                                            </h2>

                                            <p className="text-base sm:text-lg font-bold text-green-600 mt-1">
                                                ₹{item.price}
                                            </p>

                                            {/* Quantity */}
                                            <div className="flex items-center gap-2 sm:gap-3 mt-3">

                                                <button
                                                    onClick={() => dispatch(decreaseQuantity(item.id))}
                                                    className="bg-gray-200 hover:bg-gray-300 w-8 h-8 rounded font-bold"
                                                >
                                                    -
                                                </button>

                                                <input
                                                    type="number"
                                                    min="1"
                                                    value={
                                                        quantityInputs[item.id] ?? item.quantity
                                                    }
                                                    onChange={(e) =>
                                                        setQuantityInputs({
                                                            ...quantityInputs,
                                                            [item.id]: Number(e.target.value),
                                                        })
                                                    }
                                                    className="w-12 sm:w-16 h-8 rounded border px-1 sm:px-2 text-center"
                                                />

                                                <button
                                                    onClick={() => dispatch(increaseQuantity(item.id))}
                                                    className="bg-gray-200 hover:bg-gray-300 w-8 h-8 rounded font-bold"
                                                >
                                                    +
                                                </button>

                                            </div>
                                        </div>
                                    </div>

                                    {/* Buttons */}
                                    <div className="flex justify-end gap-4 mt-4 pt-3 border-t">

                                        <button
                                            onClick={() =>
                                                dispatch(
                                                    setQuantity({
                                                        id: item.id,
                                                        quantity: Math.max(
                                                            1,
                                                            quantityInputs[item.id] ?? item.quantity
                                                        ),
                                                    })
                                                )
                                            }
                                            className="text-blue-600 hover:text-blue-800 font-semibold text-sm sm:text-base"
                                        >
                                            Update
                                        </button>

                                        <button
                                            onClick={() =>
                                                dispatch(removeFromCart(item.id))
                                            }
                                            className="text-red-500 hover:text-red-700 font-semibold text-sm sm:text-base"
                                        >
                                            Remove
                                        </button>

                                    </div>
                                </div>
                            ))
                        )}
                    </div>

                    {/* Cart Summary */}
                    <div className="lg:col-span-1">

                        <div className="bg-white p-4 sm:p-6 rounded-lg shadow lg:sticky lg:top-5">

                            <h2 className="text-xl sm:text-2xl font-bold mb-5">
                                Cart Summary
                            </h2>

                            <div className="flex justify-between mb-3 text-sm sm:text-base">
                                <span>Subtotal</span>
                                <span>₹{total}</span>
                            </div>

                            <div className="flex justify-between mb-3 text-sm sm:text-base">
                                <span>Delivery</span>
                                <span>₹50</span>
                            </div>

                            <hr className="my-4" />

                            <div className="flex justify-between text-lg sm:text-xl font-bold">
                                <span>Total</span>
                                <span>₹{total + 50}</span>
                            </div>

                            <button onClick={handleCheckout}
                                className="w-full bg-blue-600 text-white py-3 rounded-lg mt-6
                       hover:bg-blue-700 transition duration-200
                       text-sm sm:text-base font-semibold"
                            >
                                Checkout
                            </button>

                        </div>
                    </div>

                </div>
            </div>
        </div>


    );
};

export default Cart;

