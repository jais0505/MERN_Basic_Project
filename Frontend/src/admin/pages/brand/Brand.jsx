import { useEffect, useState } from 'react'
import styles from './Brand.module.css'
import axios from 'axios'

const Brand = () => {
    const [brand, setBrand] = useState("");
    const [brandRows, setBrandRows] = useState([]);
    const [brandEditId, setBrandEditId] = useState(null);

    const handleSubmit = (e) => {
        e.preventDefault();
        const data = {
            brandName: brand
        }

        if (brandEditId === null) {
            axios.post("http://localhost:5000/Brand", data).then((res) => {
                setBrand("");
                fetchBrand();
                alert(res.data.message);
            });
        } else {
            axios.put(`http://localhost:5000/Brand/${brandEditId}`, data).then((res) => {
                setBrand("");
                setBrandEditId(null);
                fetchBrand();
                alert(res.data.message);
            }).catch((err) => {
                console.error(err);
            })
        }

    }

    const fetchBrand = () => {
        axios.get("http://localhost:5000/Brand").then((res) => {
            console.log(res.data.brand);
            setBrandRows(res.data.brand);
        }).catch((err) => {
            console.error(err);
        })
    }

    const handleDelete = (id) => {
        axios.delete(`http://localhost:5000/Brand/${id}`).then((res) => {
            console.log(res.data.message);
            alert(res.data.message);
            fetchBrand();
        }).catch((err) => {
            console.error(err);
        })
    }

    const handleEditFetch = (id) => {
        const result = brandRows.find((row) => row._id === id);
        if (result) {
            setBrandEditId(result._id);
            setBrand(result.brandName);
        }
    }

    useEffect(() => {
        fetchBrand();
    }, [])

    return (
        <div className={styles.container}>
            <h1>Brand</h1>
            <form action="" onSubmit={handleSubmit}>
                <table border="1">
                    <tbody>
                        <tr>
                            <td>Brand</td>
                            <td>
                                <input type="text" value={brand} onChange={(e) => setBrand(e.target.value)} />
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
                        <th>Brand</th>
                        <th>Action</th>
                    </tr>
                </thead>
                <tbody>
                    {brandRows.map((row, index) => (
                        <tr key={index}>
                            <td>{index + 1}</td>
                            <td>{row.brandName}</td>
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

export default Brand