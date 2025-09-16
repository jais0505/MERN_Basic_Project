import { useEffect, useRef, useState } from 'react'
import styles from './UserRegistration.module.css'
import axios from 'axios'
const UserRegistartion = () => {
    const [name, setName] = useState("");
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [contact, setContact] = useState("");
    const [adddress, setAddress] = useState("");
    const [image, setImage] = useState(null);
    const [districtId, setDistrictId] = useState("");
    const [placeId, setPlaceId] = useState("");

    const fileInputRef = useRef(null);

    const [districtRows, setDistrictRows] = useState([]);
    const [placeRows, setPlaceRow] = useState([]);

    const [filteredPlace, setFilteredPlace] = useState([]);

    const fetchDistrict = () =>{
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
            setPlaceRow(res.data.place);
        }).catch((err) => {
            console.error(err);
        })
    }

    const handleSubmit = (e) => {
        e.preventDefault();

        const formData = new FormData();
        formData.append("userName", name);
        formData.append("userEmail", email);
        formData.append("userPassword", password);
        formData.append("userContact", contact);
        formData.append("userAddress", adddress);
        formData.append("placeId", placeId)

        if (image) {
            formData.append("userImage", image);
        }

        axios.post("http://localhost:5000/User", formData, {
            headers: {
                "Content-Type": "multipart/form-data",
            },
        }).then(res => {
            resetForm();
            alert(res.data.message);
        }).catch(err => console.error(err));
    }

    const resetForm = () => {
        setName("");
        setEmail("");
        setPassword("");
        setContact("");
        setAddress("");
        if (fileInputRef.current) {
            fileInputRef.current.value = ""
        }
    }

    useEffect(() =>{
        fetchDistrict();
        fetchPlace();
    },[]);


    useEffect(() => {
        if(districtId){
            const filtered = placeRows.filter(place =>{
                if(place.districtId) {
                    if(typeof place.districtId === 'string') {
                        return place.districtId === districtId;
                    } else if(typeof place.districtId === 'object') {
                        return place.districtId._id === districtId;
                    }
                }
                return false;
            });
            setFilteredPlace(filtered);
        } else{
            setFilteredPlace([]);
        }
    }, [districtId, placeRows]);
    return (
        <div className={styles.container}>
            <h1>UserRegistration</h1>
            <form action="" onSubmit={handleSubmit}>
                <table border="1">
                    <tbody>
                        <tr>
                            <td>Name</td>
                            <td>
                                <input type="text" value={name} onChange={(e) => setName(e.target.value)} />
                            </td>
                        </tr>
                        <tr>
                            <td>Email</td>
                            <td>
                                <input type="text" value={email} onChange={(e) => setEmail(e.target.value)} />
                            </td>
                        </tr>
                        <tr>
                            <td>Password</td>
                            <td>
                                <input type="text" value={password} onChange={(e) => setPassword(e.target.value)} />
                            </td>
                        </tr>
                        <tr>
                            <td>Contact</td>
                            <td>
                                <input type="text" value={contact} onChange={(e) => setContact(e.target.value)} />
                            </td>
                        </tr>
                        <tr>
                            <td>District</td>
                            <td>
                                <select value={districtId} onChange={(e) => setDistrictId(e.target.value)}>
                                    <option value="">---District---</option>
                                    {districtRows.map((row) => (
                                        <option key={row._id} value={row._id}>{row.districtName}</option>
                                    ))}
                                </select>
                            </td>
                        </tr>
                        <tr>
                            <td>Place</td>
                            <td>
                                <select value={placeId} onChange={(e) => setPlaceId(e.target.value)}>
                                    <option value="">---Place---</option>
                                    {filteredPlace.map((row) => (
                                        <option key={row._id} value={row._id}>{row.placeName}</option>
                                    ))}
                                </select>
                            </td>
                        </tr>
                        <tr>
                            <td>Address</td>
                            <td>
                                <textarea name="" id="" cols={20} rows={5} value={adddress} onChange={(e) => setAddress(e.target.value)}></textarea>
                            </td>
                        </tr>
                        <tr>
                            <td>Profile Image</td>
                            <td>
                                <input type="file" ref={fileInputRef} onChange={(e) => setImage(e.target.files[0])} />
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

        </div>
    )
}

export default UserRegistartion