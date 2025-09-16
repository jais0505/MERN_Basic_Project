import { useState, useEffect, useRef } from 'react';
import axios from 'axios';
import styles from './Item.module.css';

const Item = () => {
  const [itemName, setItemName] = useState("");
  const [itemImage, setItemImage] = useState(null);
  const [itemRows, setItemRows] = useState([]);
  const [itemEditId, setItemEditId] = useState(null);

  const fileInputRef = useRef(null);

  const fetchItems = () => {
    axios.get("http://localhost:5000/Item")
      .then(res => setItemRows(res.data.item))
      .catch(err => console.error(err));
  };

  useEffect(() => {
    fetchItems();
  }, []);


  const handleSubmit = (e) => {
    e.preventDefault();

    const formData = new FormData();
    formData.append("itemName", itemName);

    if (itemImage) {
      formData.append("photo", itemImage)
    }

    if (!itemEditId) {
      axios.post("http://localhost:5000/Item", formData, {
        headers: {
          "Content-Type": "multipart/form-data",
        },
      })
        .then(res => {
          resetForm();
          fetchItems();
          alert(res.data.message);
        })
        .catch(err => console.error(err));
    } else {
      axios.put(`http://localhost:5000/Item/${itemEditId}`, formData)
        .then(res => {
          resetForm();
          fetchItems();
          alert(res.data.message);
        })
        .catch(err => console.error(err));

      alert("Editing with photo is not supported");
    }
  };


  const handleDelete = (id) => {
    axios.delete(`http://localhost:5000/Item/${id}`)
      .then(res => {
        fetchItems();
        alert(res.data.message);
      })
      .catch(err => console.error(err));
  };

  
  const handleEditFetch = (id) => {
    const result = itemRows.find(row => row._id === id);
    if (result) {
      setItemEditId(result._id);
      setItemName(result.itemName);
    }
  };

 const resetForm = () => {
  setItemName("");
  setItemEditId(null);
  setItemImage(null);
  if (fileInputRef.current) {
    fileInputRef.current.value = ""
  }
};

  return (
    <div className={styles.container}>
      <h1>Items</h1>
      <form onSubmit={handleSubmit}>
        <table border="1">
          <tbody>
            <tr>
              <td>Item</td>
              <td>
                <input
                  type="text"
                  value={itemName}
                  onChange={(e) => setItemName(e.target.value)}
                  required
                />
              </td>
            </tr>
            <tr>
              <td>Photo</td>
              <td>
                <input type="file" ref={fileInputRef} onChange={(e) => setItemImage(e.target.files[0])} />
              </td>
            </tr>
            <tr>
              <td colSpan={2}>
                <div style={{ display: "flex", justifyContent: "center" }}>
                  <input type="submit" value={itemEditId ? "Update" : "Submit"} />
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
            <th>Item</th>
            <th>Photo</th>
            <th>Action</th>
          </tr>
        </thead>
        <tbody>
          {itemRows.map((row, index) => (
            <tr key={row._id}>
              <td>{index + 1}</td>
              <td>{row.itemName}</td>
              <td>
                {row.itemImage ? (
                  <img src={row.itemImage} alt="Item" width="100" />
                ) : (
                  "No image"
                )}
              </td>
              <td>
                <button onClick={() => handleDelete(row._id)}>Delete</button>
                <button onClick={() => handleEditFetch(row._id)}>Edit</button>
              </td>
            </tr>
          ))}
          {itemRows.length === 0 && (
            <tr>
              <td colSpan={3} style={{ textAlign: "center" }}>No items found</td>
            </tr>
          )}
        </tbody>
      </table>
    </div>
  );
};

export default Item;
