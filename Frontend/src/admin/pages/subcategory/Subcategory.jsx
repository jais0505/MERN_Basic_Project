import { useEffect, useState } from 'react'
import styles from './Subcategory.module.css'
import axios from 'axios'

const Subcategory = () => {
    const [CategoryRows, setCategoryRows] = useState([]);
    const [catId, setCatId] = useState("");
    const [subcategory, setSubcategory] = useState("");
    const [subcategoryRows, setSubcategoryRows] = useState([]);
    const [subcategoryEditId, setSubcategoryEditId] = useState(null);

    const fetchCategory = () => {
        axios.get("http://localhost:5000/Category").then((res) => {
            console.log(res.data.category);
            setCategoryRows(res.data.category);
        }).catch((err) => {
            console.error(err);
        })
    }

    const handleSubmit = (e) => {
        e.preventDefault();
        const data = {
            subcategoryName: subcategory,
            categoryId: catId
        }

        if (subcategoryEditId === null) {
            axios.post("http://localhost:5000/Subcategory", data).then((res) => {
                setSubcategory("");
                setCatId("");
                alert(res.data.message);
                fetchSubcategory();
            })
        } else{
            axios.put(`http://localhost:5000/Subcategory/${subcategoryEditId}`, data).then((res) =>{
                setSubcategory("");
                setCatId("");
                setSubcategoryEditId(null);
                fetchSubcategory();
                alert(res.data.message);
            }).catch((err) => {
                console.error(err);
            })
        }

    }

    const fetchSubcategory = () => {
        axios.get("http://localhost:5000/Subcategory").then((res) => {
            console.log(res.data.subcategory);
            setSubcategoryRows(res.data.subcategory);
        }).catch((err) => {
            console.error(err);
        })
    }

    const handleDelete = (id) => {
        axios.delete(`http://localhost:5000/Subcategory/${id}`).then((res) => {
            console.log(res.data.message);
            alert(res.data.message);
            fetchSubcategory();
        }).catch((err) => {
            console.error(err);
        })
    }

    const handleEditFetch = (id) => {
        const result = subcategoryRows.find((row) => row._id === id);
        if (result) {
            setSubcategoryEditId(result._id);
            setSubcategory(result.subcategoryName);
            setCatId(result.categoryId ? result.categoryId._id : "");
        }
    }

    useEffect(() => {
        fetchCategory();
        fetchSubcategory();
    }, []);

    return (
        <div className={styles.container}>
            <h1>Subcategory</h1>
            <form action="" onSubmit={handleSubmit}>
                <table border="1">
                    <tbody>
                        <tr>
                            <td>Category</td>
                            <td>
                                <select value={catId} onChange={(e) => setCatId(e.target.value)}>
                                    <option value="">-----Select category-----</option>
                                    {CategoryRows.map((row) => (
                                        <option key={row._id} value={row._id}>{row.categoryName}</option>
                                    ))}
                                </select>
                            </td>
                        </tr>
                        <tr>
                            <td>Subcategory</td>
                            <td>
                                <input type="text" value={subcategory} onChange={(e) => setSubcategory(e.target.value)} />
                            </td>
                        </tr>
                        <tr>
                            <td colSpan={2}>
                                <div style={{ display: "flex", justifyContent: "center" }}>
                                    <input type="submit" value="Submit" />
                                </div>
                            </td>
                        </tr>
                    </tbody>
                </table>
            </form>

            <table border="1" className={styles.table2}>
                <thead>
                    <tr>
                        <th>SlNo</th>
                        <th>Subcategory</th>
                        <th>Category</th>
                        <th>Action</th>
                    </tr>
                </thead>
                <tbody>
                    {subcategoryRows && subcategoryRows.map((row, index) => (
                        <tr key={index}>
                            <td>{index + 1}</td>
                            <td>{row.subcategoryName}</td>
                            <td>{row.categoryId ? row.categoryId.categoryName : "Unknown"}</td>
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

export default Subcategory