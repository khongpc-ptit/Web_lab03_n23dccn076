import React, { useEffect, useState } from 'react';
import { getProducts, createProduct, deleteProduct } from '../apiService'; // Đảm bảo file apiService.js nằm trong thư mục src/

const Home = () => {
    const [products, setProducts] = useState([]); // Dữ liệu từ API
    const [newName, setNewName] = useState("");
    const [newPrice, setNewPrice] = useState("");

    // 1. GET: Lấy danh sách sản phẩm từ Backend khi trang web tải lên
    useEffect(() => {
        fetchData();
    }, []);

    const fetchData = async () => {
        try {
            const response = await getProducts();
            setProducts(response.data);
        } catch (error) {
            console.error("Không thể lấy dữ liệu từ Backend:", error);
        }
    };

    // 2. POST: Thêm sản phẩm mới
    const handleAddProduct = async (e) => {
        e.preventDefault();
        if (!newName || !newPrice) return alert("Vui lòng nhập đủ tên và giá");

        try {
            const productData = { 
                name: newName, 
                price: parseFloat(newPrice) 
            };
            await createProduct(productData);
            setNewName("");
            setNewPrice("");
            fetchData(); // Load lại danh sách mới
            alert("Thêm sản phẩm thành công!");
        } catch (error) {
            alert("Lỗi khi thêm sản phẩm!");
        }
    };

    // 3. DELETE: Xóa sản phẩm
    const handleDelete = async (id) => {
        if (window.confirm("Bạn có chắc chắn muốn xóa sản phẩm này?")) {
            try {
                await deleteProduct(id);
                fetchData(); // Load lại danh sách sau khi xóa
            } catch (error) {
                alert("Lỗi khi xóa sản phẩm!");
            }
        }
    };

    return (
        <>
            <header className="hero">
                <div className="hero-content">
                    <h1>SĂN SALE CỰC KHỦNG</h1>
                    <p>Giảm giá lên đến 50% cho tất cả dòng máy Apple chính hãng.</p>
                    <button className="btn-primary">Mua Ngay</button>
                </div>
            </header>

            <main className="container">
                {/* PHẦN QUẢN LÝ (Để chấm điểm yêu cầu POST) */}
                <section style={{ backgroundColor: '#f9f9f9', padding: '20px', borderRadius: '10px', marginBottom: '40px', border: '1px solid #ddd' }}>
                    <h2 style={{ color: '#333', marginBottom: '15px' }}>Thêm sản phẩm mới (API Post)</h2>
                    <form onSubmit={handleAddProduct} style={{ display: 'flex', gap: '10px' }}>
                        <input 
                            type="text" placeholder="Tên sản phẩm..." 
                            value={newName} onChange={(e) => setNewName(e.target.value)}
                            style={{ padding: '8px', flex: 1 }}
                        />
                        <input 
                            type="number" placeholder="Giá..." 
                            value={newPrice} onChange={(e) => setNewPrice(e.target.value)}
                            style={{ padding: '8px', width: '150px' }}
                        />
                        <button type="submit" className="btn-primary" style={{ padding: '8px 20px' }}>Thêm</button>
                    </form>
                </section>

                <h2 className="section-title">Sản Phẩm Từ Backend (API Get)</h2>
                <div className="product-grid">
                    {products.length > 0 ? (
                        products.map(product => (
                            <div key={product.id} className="product-card">
                                <div className="product-img">
                                    <img src={product.img || "https://via.placeholder.com/150"} alt={product.name} />
                                </div>
                                <div className="product-info">
                                    <h3>{product.name}</h3>
                                    <p className="price">{new Intl.NumberFormat('vi-VN').format(product.price)}đ</p>
                                    <div style={{ display: 'flex', gap: '5px', marginTop: '10px' }}>
                                        <button className="btn-add-cart">Thêm vào giỏ</button>
                                        <button 
                                            onClick={() => handleDelete(product.id)}
                                            style={{ backgroundColor: '#ff4d4d', color: 'white', border: 'none', borderRadius: '5px', padding: '5px 10px', cursor: 'pointer' }}
                                        >
                                            Xóa
                                        </button>
                                    </div>
                                </div>
                            </div>
                        ))
                    ) : (
                        <p style={{ textAlign: 'center', width: '100%' }}>Đang tải sản phẩm hoặc Database trống...</p>
                    )}
                </div>
            </main>
        </>
    );
};

export default Home;