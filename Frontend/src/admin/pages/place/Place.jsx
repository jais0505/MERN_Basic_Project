import { useEffect, useState } from 'react';
import styles from './Place.module.css'
import axios from 'axios'
const Place = () => {
    const [districtRows, setDistrictRows] = useState([]);
    const [place, setPlace] = useState("");
    const [disId, setDisId] = useState("");
    const [placeRows, setPlaceRows] = useState([]);
    const [placeEditId, setPlaceEditId] = useState(null);

    const fetchDistrict = () => {
        axios.get("http://localhost:5000/District").then((res) => {
            console.log(res.data.district);
            setDistrictRows(res.data.district);
        }).catch((err) => {
            console.error(err);
        })
    }

    const fetchPlace = () => {
        axios.get("http://localhost:5000/Place").then((res) => {
            console.log(res.data.place);
            setPlaceRows(res.data.place);
        }).catch((err) => {
            console.error(err);
        })
    }

    const handleSubmit = (e) => {
        e.preventDefault();
        const data = {
            placeName: place,
            districtId: disId
        }
        if (placeEditId === null) {
            axios.post("http://localhost:5000/Place", data).then((res) => {
                setPlace("");
                setDisId("");
                fetchPlace();
                alert(res.data.message);
            })
        } else {
            axios.put(`http://localhost:5000/Place/${placeEditId}`, data).then((res) => {
                setPlace("");
                setDisId("");
                setPlaceEditId(null);
                fetchPlace();
                alert(res.data.message);
            }).catch((err) => {
                console.error(err)
            })
        }

    }

    const handleDelete = (id) => {
        axios.delete(`http://localhost:5000/Place/${id}`).then((res) => {
            console.log(res.data.message);
            alert(res.data.message);
            fetchPlace();
        }).catch((err) => {
            console.error(err)
        })
    }

    const handleEditFetch = (id) => {
        const result = placeRows.find((row) => row._id === id);
        if (result) {
            setPlaceEditId(result._id);
            setPlace(result.placeName);
            setDisId(result.districtId ? result.districtId._id : "")
        }
    }

    useEffect(() => {
        fetchDistrict();
        fetchPlace();
    }, []);
    return (
        <div className={styles.container}>
            <h1>Place</h1>
            <form action="">
                <table border="1">
                    <tbody>
                        <tr>
                            <td>District</td>
                            <td>
                                <select value={disId} onChange={(e) => setDisId(e.target.value)}>
                                    <option value="">-----Select district-----</option>
                                    {districtRows.map((row) => (
                                        <option key={row._id} value={row._id}>{row.districtName}</option>
                                    ))}
                                </select>
                            </td>
                        </tr>
                        <tr>
                            <td>Place</td>
                            <td>
                                <input type="text" value={place} onChange={(e) => setPlace(e.target.value)} />
                            </td>
                        </tr>
                        <tr>
                            <td colSpan={2}>
                                <div style={{ display: "flex", justifyContent: "center" }}>
                                    <button onClick={handleSubmit}>Submit</button>
                                </div>
                            </td>
                        </tr>
                    </tbody>
                </table>
            </form>

            <table border="1" className={styles.table2}>
                <thead>
                    <tr>
                        <th>SlNO</th>
                        <th>Place</th>
                        <th>District</th>
                        <th>Action</th>
                    </tr>
                </thead>
                <tbody>
                    {placeRows.map((row, index) => (

                        <tr key={index}>
                            <td>{index + 1}</td>
                            <td>{row.placeName}</td>
                            <td>{row.districtId ? row.districtId.districtName : 'Unknown'}</td>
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

export default Place;