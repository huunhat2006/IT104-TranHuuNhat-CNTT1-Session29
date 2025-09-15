import React, { useEffect } from "react";

type Product = {
  id: number;
  product_name: string;
  image: string;
  price: number;
  quantity: number;
  created_at: string;
};

const ProductList: React.FC = () => {
  useEffect(() => {
    fetch("http://localhost:3001/product")
      .then(res => res.json())
      .then((data: Product[]) => console.log("Danh sách sản phẩm:", data))
      .catch(err => console.error("Lỗi gọi API:", err));
  }, []);

  return <div>Kiểm tra console để xem danh sách sản phẩm</div>;
};

export default ProductList;
