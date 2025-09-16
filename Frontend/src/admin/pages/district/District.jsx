import { useEffect, useState } from 'react'
import styles from './District.module.css'
import axios from 'axios'

const District = () => {
    const [district, setDistrict] = useState("");
    const [districtRows, setDistrictRows] = useState([]);
    const [districtEditId, setDistrictEditId] = useState(null);

    const handleSubmit = (e) => {
        e.preventDefault();
        const data = {
            districtName: district
        }

       if(districtEditId === null){
         axios.post("http://localhost:5000/District", data).then((res) => {
            setDistrict("");
            fetchDistrict();
            alert(res.data.message);
        });
       } else{
        axios.put(`http://localhost:5000/District/${districtEditId}`, data).then((res) =>{
            setDistrict("");
            setDistrictEditId(null);
            fetchDistrict();
            alert(res.data.message);
        }).catch((err) =>{
            console.error(err)
        })
       }
    }

    const fetchDistrict = () => {
        axios.get("http://localhost:5000/District").then((res) => {
            console.log(res.data.distirct);
            setDistrictRows(res.data.district);
        }).catch((err) => {
            console.error(err)
        })
    }

    const handleDelete = (id) =>{
        axios.delete(`http://localhost:5000/District/${id}`).then((res) => {
            console.log(res.data.message);
            alert(res.data.message)
            fetchDistrict()
        }).catch((err) =>{
            console.error(err)
        })
    }

    const handleEditfetch = (id) => {
  const result = districtRows.find((row) => row._id === id);
  if (result) {
    setDistrictEditId(result._id);
    setDistrict(result.districtName);
  }
};


    useEffect(() => {
        fetchDistrict();    
    }, []);

    return (
        <div className={styles.main}>
            <h1>District</h1>
            <form action="">
                <table border="1" className={styles.table1}>
                    <tbody>
                    <tr>
                        <td>District</td>
                        <td>
                            <input type="text" value={district} onChange={(e) => setDistrict(e.target.value)} />
                        </td>
                    </tr>
                    <tr>
                        <td colSpan={2}>
                            <div style={{ display: "flex", justifyContent: "center" }}>
                                <input type="submit" value="Submit" onClick={handleSubmit} />
                            </div>
                        </td>
                    </tr>
                    </tbody>
                </table>
            </form>

            <table border="2">
                <thead>
                    <tr>
                        <th>SlNo</th>
                        <th>District</th>
                        <th>Action</th>
                    </tr>
                </thead>
                <tbody>
                    {districtRows.map((row, index) => (
                        <tr key={index}>
                            <td>{index + 1}</td>
                            <td>{row.districtName}</td>
                            <td>
                                <button onClick={() => handleDelete(row._id)}>Delete</button>
                                <button onClick={() => handleEditfetch(row._id)}>Edit</button>
                            </td>
                        </tr>
                    ))}
                </tbody>
            </table>
        </div>
    )
}

export default District