import { useEffect, useState } from 'react'
import styles from './Color.module.css'
import axios from "axios"

const Color = () => {
    const [color, setColor] = useState("");
    const [colorRows, setColorRows] = useState([]);
    const [colorEditId, setColorEditId] = useState(null);

    const handleSubmit = (e) => {
        e.preventDefault();
        const data = {
            colorName: color
        }

        if (colorEditId === null) {
            axios.post("http://localhost:5000/Color", data).then((res) => {
                setColor("");
                fetchColor();
                alert(res.data.message);
            }).catch((err) => {
                console.error(err);
            });
        } else {
            axios.put(`http://localhost:5000/Color/${colorEditId}`, data).then((res) => {
                setColor("");
                setColorEditId(null);
                fetchColor();
                alert(res.data.message);
            }).catch((err) => {
                console.error(err.message);
            });
        }
    }

    const fetchColor = () => {
        axios.get("http://localhost:5000/Color").then((res) => {
            console.log(res.data.color);
            setColorRows(res.data.color);
        }).catch((err) => {
            console.error(err);
        })
    }

    const deleteColor = (id) => {
        axios.delete(`http://localhost:5000/Color/${id}`).then((res) => {
            console.log(res.data.message);
            alert(res.data.message);
            fetchColor();
        }).catch((err) => {
            console.error(err);
        })
    }

    const handleEditFetch = (id) => {
        const result = colorRows.find((row) => row._id === id);
        if (result) {
            setColorEditId(result._id);
            setColor(result.colorName);
        }
    }

    useEffect(() => {
        fetchColor();
    }, []);

    return (
        <div className={styles.container}>
            <h1>Color</h1>
            <form action="" onSubmit={handleSubmit}>
                <table border="1">
                    <tbody>
                        <tr>
                            <td>Color</td>
                            <td>
                                <input type="text" value={color} onChange={(e) => setColor(e.target.value)} />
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
                        <th>Color</th>
                        <th>Action</th>
                    </tr>
                </thead>
                <tbody>
                    {colorRows.map((row, index) => (
                        <tr key={index}>
                            <td>{index + 1}</td>
                            <td>{row.colorName}</td>
                            <td>
                                <button onClick={() => deleteColor(row._id)}>Delete</button>
                                <button onClick={() => handleEditFetch(row._id)}>Edit</button>
                            </td>
                        </tr>
                    ))}
                </tbody>
            </table>
        </div>
    )
}

export default Color
