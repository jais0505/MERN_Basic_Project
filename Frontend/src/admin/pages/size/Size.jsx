import { useEffect, useState } from 'react'
import styles from './Size.module.css'
import axios from "axios"

const Size = () => {
    const [size, setSize] = useState("");
    const [sizeRows, setSizeRows] = useState([]);
    const [sizeEditId, setSizeEditId] = useState(null);

    const handleSubmit = (e) => {
        e.preventDefault();
        const data = {
            sizeName: size
        }

        if (sizeEditId === null) {
            axios.post("http://localhost:5000/Size", data).then((res) => {
                setSize("");
                fetchSize();
                alert(res.data.message);
            })
        } else {
            axios.put(`http://localhost:5000/Size/${sizeEditId}`, data).then((res) => {
                setSize("");
                setSizeEditId(null);
                fetchSize();
                alert(res.data.message);
            }).catch((err) => {
                console.error(err.message);
            })
        }

    }

    const fetchSize = () => {
        axios.get("http://localhost:5000/Size").then((res) => {
            console.log(res.data.size);
            setSizeRows(res.data.size);
        }).catch((err) => {
            console.error(err);
        })
    }

    const deleteSize = (id) => {
        axios.delete(`http://localhost:5000/Size/${id}`).then((res) => {
            console.log(res.data.message);
            alert(res.data.message);
            fetchSize();
        }).catch((err) => {
            console.error(err);
        })
    }

    const handleEditFecth = (id) => {
        const result = sizeRows.find((row) => row._id === id);
        if (result) {
            setSizeEditId(result._id);
            setSize(result.sizeName);
        }
    }

    useEffect(() => {
        fetchSize();
    }, []);
    return (
        <div className={styles.container}>
            <h1>Size</h1>
            <form action="" onSubmit={handleSubmit}>
                <table border="1">
                    <tbody>
                        <tr>
                            <td>Size</td>
                            <td>
                                <input type="text" value={size} onChange={(e) => setSize(e.target.value)} />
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

            <table border="1" className={styles.table2}>
                <thead>
                    <tr>
                        <th>SlNo</th>
                        <th>Size</th>
                        <th>Action</th>
                    </tr>
                </thead>
                <tbody>
                    {sizeRows.map((row, index) => (
                        <tr key={index}>
                            <td>{index + 1}</td>
                            <td>{row.sizeName}</td>
                            <td>
                                <button onClick={() => deleteSize(row._id)}>Delete</button>
                                <button onClick={() => handleEditFecth(row._id)}>Edit</button>
                            </td>
                        </tr>
                    ))}

                </tbody>
            </table>
        </div>
    )
}

export default Size