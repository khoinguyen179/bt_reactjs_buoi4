import { useState } from "react";
import Shoes from "./shoes.jsx";
import Detail from "./detail.jsx";
import data from "./data.json";
import Cart from "./cart";

export default function ShoppingShoes() {
    const [listShoes, setListShoes] = useState(data);
    const [detailShoes, setDetailShoes] = useState(null);
    const [listCarts, setListCarts] = useState([]);

    const renderListShoes = () => {
        return listShoes.map((item) => {
            return (
                <Shoes
                    key={item.maSP}
                    data={item}
                    handleDetailProps={handleDetail}
                    handleAddToCartProps={handleAddToCart}
                />
            );
        });
    };

    const findIndexCart = (maSP) => {
        const index = listCarts.findIndex((item) => item.id === maSP);
        return index;
    };

    // handleAddToCart nhận data từ component con (Phone)
    const handleAddToCart = (data) => {
        // Tạo đối tượng product add to cart
        const productToCart = {
            e: data.id,
            tenSP: data.name,
            soLuong: 1,
            giaBan: data.price,
        };

        const index = findIndexCart(productToCart.id);

        if (index !== -1) {
            // Update
            const newListCarts = [...listCarts];
            newListCarts[index].soLuong += 1;
            setListCarts(newListCarts);
        } else {
            // ADD
            // clone listCarts & add productToCart
            const newListCarts = [...listCarts, productToCart];
            setListCarts(newListCarts);
        }
    };

    // handleDetail nhận data từ component con (Phone)
    const handleDetail = (data) => {
        setDetailShoes(data);
    };

    // handleRemoveProductCart nhận data từ component con (Cart)
    const handleRemoveProductCart = (maSP) => {
        const newListCart = listCarts.filter((item) => item.id !== maSP);
        setListCarts(newListCart);

        // const index = findIndexCart(maSP);
        // if (index !== -1) {
        //   const newListCart = [...listCarts];
        //   newListCart.splice(index, 1);
        //   setListCarts(newListCart);
        // }
    };

    const handleUpdateQtyCart = (maSP, isPlus) => {
        const index = findIndexCart(maSP);
        if (index !== -1) {
            const newListCart = [...listCarts];
            if (isPlus) {
                newListCart[index].soLuong += 1;
            } else {
                newListCart[index].soLuong -= 1;
                if (newListCart[index].soLuong < 1) {
                    // remove
                    newListCart.splice(index, 1);
                }
            }
            setListCarts(newListCart);
        }
    };

    return (
        <div className="container mx-auto">
            <h1>* Shopping Shoes</h1>
            <Cart
                listCarts={listCarts}
                handleRemoveProductCartProps={handleRemoveProductCart}
                handleUpdateQtyCartProps={handleUpdateQtyCart}
            />
            <div className="grid grid-cols-3">{renderListShoes()}</div>
            <Detail detailShoes={detailShoes} />
        </div>
    );
}
