// function Table()
// {
// const [tableData, setTableData] = useState([]);

    

//     return(
//         <table className="w-full  border mt-6 "> 
//             <thead >
//                 <tr className="bg-gray-100">
//                     <th className="border p-2 ">Name</th>
//                      <th className="border p-2 ">Email</th>
//                       <th className="border p-2">Actions</th>
//                 </tr>
//             </thead>
//             <tbody>

//             </tbody>
//         </table>
//     )
// }

// export default Table

// function Table({ tableData }) {
//   return (
//     <table className="w-full border mt-6 border-collapse">
//       <thead>
//         <tr className="bg-gray-100">
//           <th className="border p-2 text-left">Name</th>
//           <th className="border p-2 text-left">Email</th>
//           <th className="border p-2 text-left">Actions</th>
//         </tr>
//       </thead>
//       <tbody>
//         {tableData.map((row, index) => (
//           <tr key={index} className="hover:bg-gray-50">
//             <td className="border p-2">{row.name}</td>
//             <td className="border p-2">{row.email}</td>
//             <td className="border p-2">
//               <button className="bg-red-500 text-white px-2 py-1 rounded mr-2">Delete</button>
//               <button className="bg-green-500 text-white px-2 py-1 rounded">Edit</button>
//             </td>
//           </tr>
//         ))}
//       </tbody>
//     </table>
//   );
// }

// export default Table;


function Table({ tableData, handleDelete, handleEdit }) {
  return (
    <table className="w-full border mt-6 border-collapse">
      <thead>
        <tr className="bg-gray-100">
          <th className="border p-2 text-left">Name</th>
          <th className="border p-2 text-left">Email</th>
          <th className="border p-2 text-left">Actions</th>
        </tr>
      </thead>
      <tbody>
        {tableData.map((row, index) => (
          <tr key={index} className="hover:bg-gray-50">
            <td className="border p-2">{row.name}</td>
            <td className="border p-2">{row.email}</td>
            <td className="border p-2">
              <button
                className="bg-red-500 text-white px-2 py-1 rounded mr-2"
                onClick={() => handleDelete(index)}
              >
                Delete
              </button>
              <button
                className="bg-green-500 text-white px-2 py-1 rounded"
                onClick={() => handleEdit(index)}
              >
                Edit
              </button>
            </td>
          </tr>
        ))}
      </tbody>
    </table>
  );
}

export default Table;
