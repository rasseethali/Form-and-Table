// import { useState } from "react";
// import Form from "./components/Form";
// import Table from "./components/Table";
// import './App.css';

// function App() {
//   const [formData, setFormData] = useState({ name: "", email: "" });
//   const [tableData, setTableData] = useState([]);

//   const handleFormChange = (key, value) => {
//     setFormData({ ...formData, [key]: value });
//   };

//   const handleSubmit = (e) => {
//     e.preventDefault();
//     setTableData([...tableData, formData]);
//     setFormData({ name: "", email: "" }); // reset form
//   };

//   return (
//     <div className="container p-6 mx-auto max-w-2xl">
//       <Form
//         handleFormChange={handleFormChange}
//         formData={formData}
//         handleSubmit={handleSubmit}
//       />
//       <Table tableData={tableData} />
//     </div>
//   );
// }

// export default App;

import { useState } from "react";
import Form from "./components/Form";
import Table from "./components/Table";
import './App.css';

function App() {
  const initialFormData = {
    name: "",
    email: ""
  };
  const [formData, setFormData] = useState(initialFormData

  );
  const [tableData, setTableData] = useState([]);
  const [editIndex, setEditIndex] = useState(null);

  const handleFormChange = (key, value) => {
    setFormData({ ...formData, [key]: value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (editIndex !== null) {
      // editing existing row
      const newTableData = [...tableData];
      newTableData[editIndex] = formData;

      setTableData(newTableData);
      setEditIndex(null);
    } else {
      // adding new row
      setTableData([...tableData, formData]);
    }
    setFormData({ name: "", email: "" });
  };

  const handleDelete = (index) => {
    const newTableData = tableData.filter((_, i) => i !== index);
    setTableData(newTableData);
    // If editing the deleted row, reset form
    if (editIndex === index) {
      setFormData({ name: "", email: "" });
      setEditIndex(null);
    }
  };

  const handleEdit = (index) => {
    setFormData(tableData[index]);
    setEditIndex(index);
  };

  return (
    <div  className="container bg-gradient-to-r from-pink-200 via-purple-200 to-blue-200

 min-h-screen w-full flex items-center justify-center ">
      <div className="  p-6 mx-auto max-w-2xl">
        <Form
          handleFormChange={handleFormChange}
          formData={formData}
          handleSubmit={handleSubmit}
        />
        <Table
          tableData={tableData}
          handleDelete={handleDelete}
          handleEdit={handleEdit}
        />
      </div>
    </div>
  );
}

export default App;

