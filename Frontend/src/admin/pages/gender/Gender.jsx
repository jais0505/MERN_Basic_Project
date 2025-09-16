import { useEffect, useState } from 'react';
import styles from './Gender.module.css';
import axios from 'axios';

const Gender = () => {
    const [gender, setGender] = useState("");
    const [genderRows, setGenderRows] = useState([]);
    const [genderEditId, setGenderEditId] = useState(null);

    const handleSubmit = (e) => {
        e.preventDefault();
        const data = {
            genderName: gender
        }

        if (genderEditId === null) {
            axios.post("http://localhost:5000/Gender", data).then((res) => {
                setGender("");
                fetchGender();
                alert(res.data.message);
            }).catch((err) => {
                console.error(err);
            });
        } else {
            axios.put(`http://localhost:5000/Gender/${genderEditId}`, data).then((res) => {
                setGender("");
                setGenderEditId(null);
                fetchGender();
                alert(res.data.message);
            }).catch((err) => {
                console.error(err.message);
            });
        }
    }

    const fetchGender = () => {
        axios.get("http://localhost:5000/Gender").then((res) => {
            console.log(res.data.gender);
            setGenderRows(res.data.gender);
        }).catch((err) => {
            console.error(err);
        });
    }

    const deleteGender = (id) => {
        axios.delete(`http://localhost:5000/Gender/${id}`).then((res) => {
            console.log(res.data.message);
            alert(res.data.message);
            fetchGender();
        }).catch((err) => {
            console.error(err);
        });
    }

    const handleEditFetch = (id) => {
        const result = genderRows.find((row) => row._id === id);
        if (result) {
            setGenderEditId(result._id);
            setGender(result.genderName);
        }
    }

    useEffect(() => {
        fetchGender();
    }, []);

    return (
        <div className={styles.container}>
            <h1>Gender</h1>
            <form action="" onSubmit={handleSubmit}>
                <table border="1">
                    <tbody>
                        <tr>
                            <td>Gender</td>
                            <td>
                                <input type="text" value={gender} onChange={(e) => setGender(e.target.value)} />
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
                        <th>Gender</th>
                        <th>Action</th>
                    </tr>
                </thead>
                <tbody>
                    {genderRows.map((row, index) => (
                        <tr key={index}>
                            <td>{index + 1}</td>
                            <td>{row.genderName}</td>
                            <td>
                                <button onClick={() => deleteGender(row._id)}>Delete</button>
                                <button onClick={() => handleEditFetch(row._id)}>Edit</button>
                            </td>
                        </tr>
                    ))}
                </tbody>
            </table>
        </div>
    );
}

export default Gender;
