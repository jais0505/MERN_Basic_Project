import { useEffect, useState } from 'react'
import styles from './Product.module.css'
import axios from 'axios'

const Product = () => {
    const [productName, setProductName] = useState("");
    const [productDescription, setProductDescription] = useState("");
    const [categoryId, setCategoryId] = useState("");
    const [subcategoryId, setSubcategoryId] = useState("");
    const [brandId, setBrandId] = useState("");
    const [price, setPrice] = useState("");

    const [categoryRows, setCategoryRows] = useState([]);
    const [subcategoryRows, setSubcategoryRows] = useState([]);
    const [brandRows, setBrandRows] = useState([]);
    const [productRows, setProductRows] = useState([]);

    const [filteredSubcategories, setFilteredSubcategories] = useState([]);

    const [productEditId, setProductEditId] = useState(null);

    useEffect(() => {
        fetchCategory();
        fetchBrand();
        fetchSubcategory();
        fetchProducts();
    }, []);

    const fetchCategory = () => {
        axios.get("http://localhost:5000/Category").then((res) => {
            console.log(res.data.category);
            setCategoryRows(res.data.category);
        }).catch((err) => {
            console.error(err);
        })
    }

    const fetchSubcategory = () => {
        axios.get("http://localhost:5000/Subcategory").then((res) => {
            console.log(res.data.subcategory);
            setSubcategoryRows(res.data.subcategory);
        }).catch((err) => {
            console.error(err);
        })
    }

    const fetchBrand = () =>{
        axios.get("http://localhost:5000/Brand").then((res) => {
            console.log(res.data.brand);
            setBrandRows(res.data.brand);
        }).catch((err) => {
            console.error(err);
        })
    }

    const handleSubmit = (e) =>{
        e.preventDefault();
        const data = {
            productName: productName,
            productDescription: productDescription,
            subcategoryId: subcategoryId,
            brandId: brandId,
            price: price
        }

        if(productEditId === null){
             axios.post("http://localhost:5000/Product", data).then((res) => {
                setProductName("");
                setProductDescription("");
                setCategoryId("");
                setSubcategoryId("");
                setBrandId("");
                setPrice("");
                fetchProducts();
                alert(res.data.message);
            })
        } else{
           axios.put(`http://localhost:5000/Product/${productEditId}`, data).then((res) => {
            setProductName("");
            setProductDescription("");
            setCategoryId("");
            setSubcategoryId("");
            setBrandId("");
            setPrice("");
            setProductEditId(null);
            fetchProducts();
            alert(res.data.message);
           }).catch((err) => {
            console.error(err);
        })
        } 
    }

    const fetchProducts = () => {
        axios.get("http://localhost:5000/Product").then((res) => {
            console.log(res.data.product);
            setProductRows(res.data.product);
        }).catch((err) => {
            console.error(err);
        })
    }

    const handleDelete = (id) =>{
        axios.delete(`http://localhost:5000/Product/${id}`).then((res) => {
            console.log(res.data.message);
            alert(res.data.message);
            fetchProducts();
        }).catch((err) => {
            console.error(err);
        })
    }

    const handleEditFetch = (id) =>{
        const result = productRows.find((row) => row._id === id);
        if (result) {
            setProductEditId(result._id);
            setProductName(result.productName);
            setProductDescription(result.productDescription);
            setSubcategoryId(result.subcategoryId ? result.subcategoryId._id : "");
            setBrandId(result.brandId ? result.brandId._id : "");
            setPrice(result.price);

            
        const catId = result.subcategoryId?.categoryId?._id || "";
        setCategoryId(catId);

        setSubcategoryId(result.subcategoryId?._id || "");
        }
    }


    useEffect(() => {
    if (categoryId) {
        const filtered = subcategoryRows.filter(subcat => {
            if (subcat.categoryId) {
                if (typeof subcat.categoryId === 'string') {
                    return subcat.categoryId === categoryId;
                } else if (typeof subcat.categoryId === 'object') {
                    return subcat.categoryId._id === categoryId;
                }
            }
            return false;
        });
        setFilteredSubcategories(filtered);
    } else {
        setFilteredSubcategories([]);
    }
}, [categoryId, subcategoryRows]);

  return (
    <div className={styles.container}>
        <h1>Product</h1>
        <form action="" onSubmit={handleSubmit}>
            <table border="1" className={styles.table1}>
                <tbody>
                    <tr>
                        <td>Product name</td>
                        <td>
                            <input type="text" value={productName} onChange={(e) => setProductName(e.target.value)}/>
                        </td>
                    </tr>
                    <tr>
                        <td>Product Description</td>
                        <td>
                            <textarea name="" id="" cols={20} rows={3} value={productDescription} onChange={(e) => setProductDescription(e.target.value)}></textarea>
                        </td>
                    </tr>
                    <tr>
                        <td>Category</td>
                        <td>
                            <select value={categoryId} onChange={(e) => setCategoryId(e.target.value)}>
                                <option value="">----Select category----</option>
                                {categoryRows.map((row) => (
                                    <option key={row._id} value={row._id}>{row.categoryName}</option>
                                ))}
                            </select>
                        </td>
                    </tr>
                    <tr>
                        <td>Subcategory</td>
                        <td>
                            <select value={subcategoryId} onChange={(e) => setSubcategoryId(e.target.value)}>
                                    <option value="">---Select subcategory---</option>
                                    {filteredSubcategories.map((row) => (
                                        <option key={row._id} value={row._id}>{row.subcategoryName}</option>
                                    ))}
                                </select>
                        </td>
                    </tr><tr>
                        <td>Brand</td>
                        <td>
                            <select value={brandId} onChange={(e) => setBrandId(e.target.value)}>
                                <option value="">----Select barnd----</option>
                                {brandRows.map((row) => (
                                    <option key={row._id} value={row._id}>{row.brandName}</option>
                                ))}
                            </select>
                        </td>
                    </tr>
                    <tr>
                        <td>Price</td>
                        <td>
                            <input type="text" value={price} onChange={(e) => setPrice(e.target.value)}/>
                        </td>
                    </tr>
                    <tr>
                        <td colSpan={2}>
                            <div align="center">
                                <input type="submit" />
                            </div>
                        </td>
                    </tr>
                </tbody>
            </table>
        </form>

        <table border="1">
            <thead>
                <tr>
                    <th>SlNo</th>
                    <th>Product Name</th>
                    <th>Description</th>
                    <th>Category</th>
                    <th>Subcategory</th>
                    <th>Brand</th>
                    <th>Price</th>
                    <th>Action</th>
                </tr>
            </thead>
            <tbody>
                {productRows.map((row, index) => (
                    <tr key={index}>
                        <td>{index + 1}</td>
                        <td>{row.productName}</td>
                        <td>{row.productDescription}</td>
                        <td>{row.subcategoryId.categoryId ? row.subcategoryId.categoryId.categoryName : "null"}</td>
                        <td>{row.subcategoryId ? row.subcategoryId.subcategoryName : "null"}</td>
                        <td>{row.brandId ? row.brandId.brandName : "null"}</td>
                        <td>{row.price}</td>
                        <td>
                            <button onClick={() => handleDelete(row._id)}>Delete</button>
                            <button onClick={() => handleEditFetch(row._id)}>Edit</button>
                        </td>
                    </tr>
                ))}
            </tbody>
        </table>
    </div>
  )
}

export default Product