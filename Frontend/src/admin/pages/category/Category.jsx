import { useEffect, useState } from 'react'
import styles from './Category.module.css'
import axios from 'axios'

const Category = () => {
    const [category, setCategory] = useState("");
    const [categoryRows, setCategoryRows] = useState([]);
    const [categoryEditId, setCategoryEditId] = useState(null);

    const handleSubmit = (e) => {
        e.preventDefault();
        const data = {
            categoryName: category
        }

        if (categoryEditId === null) {
            axios.post("http://localhost:5000/Category", data).then((res) => {
                setCategory("");
                fetchCategory();
                alert(res.data.message);
            })
        } else {
            axios.put(`http://localhost:5000/Category/${categoryEditId}`, data).then((res) => {
                setCategory("");
                setCategoryEditId(null);
                fetchCategory();
                alert(res.data.message);
            }).catch((err) => {
                console.error(err);
            })

        }
    }

    const fetchCategory = () => {
        axios.get("http://localhost:5000/Category").then((res) => {
            console.log(res.data.category);
            setCategoryRows(res.data.category);
        }).catch((err) => {
            console.error(err);
        });
    }

    const handleDelete = (id) => {
        axios.delete(`http://localhost:5000/Category/${id}`).then((res) => {
            console.log(res.data.message);
            alert(res.data.message);
            fetchCategory();
        }).catch((err) => {
            console.error(err);
        })
    }

    const handleEditFetch = (id) =>{
        const result = categoryRows.find((row) => row._id === id);
        if(result) {
            setCategoryEditId(result._id);
            setCategory(result.categoryName);
        }
    }

    useEffect(() => {
        fetchCategory();
    }, []);

    return (
        <div className={styles.container}>
            <h1>Category</h1>
            <form action="" onSubmit={handleSubmit}>
                <table border="2">
                    <tbody>
                        <tr>
                            <td>Catergory</td>
                            <td>
                                <input type="text" value={category} onChange={(e) => setCategory(e.target.value)} />
                            </td>
                        </tr>
                        <tr>
                            <td colSpan="2">
                                <div style={{ display: "flex", justifyContent: "center" }}>
                                    <input type="submit" value="Submit" />
                                </div>
                            </td>
                        </tr>
                    </tbody>
                </table>
            </form>

            <table border="2" className={styles.table2}>
                <thead>
                    <tr>
                        <th>SlNo</th>
                        <th>Category</th>
                        <th>Action</th>
                    </tr>
                </thead>
                <tbody>
                    {categoryRows.map((row, index) => (
                        <tr key={index}>
                            <td>{index + 1}</td>
                            <td>{row.categoryName}</td>
                            <td>
                                <button onClick={() => handleDelete(row._id)}>Delete</button>
                                <button onClick={() => handleEditFetch(row._id  )}>Edit</button>
                            </td>
                        </tr>
                    ))}
                </tbody>

            </table>
        </div>
    )
}

export default Category