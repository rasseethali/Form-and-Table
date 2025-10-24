

const Form = ({ handleFormChange, handleSubmit, formData }) => {
  return (
    <>
      <h1 className="font-semibold text-2xl mb-4">Form and Table Example</h1>
      <form className="border rounded-lg p-4" onSubmit={handleSubmit}>
        <input
          className="w-full p-2 border rounded mb-2"
          type="text"
          placeholder="Name"
          value={formData.name} // controlled input
          required
          onChange={(e) => handleFormChange("name", e.target.value)}
        />

        <input
          className="w-full p-2 border rounded mb-2"
          type="email"
          placeholder="Email"
          required
          value={formData.email} // controlled input
          onChange={(e) => handleFormChange("email", e.target.value)}
        />

        <button className="bg-blue-500 py-2 px-4 text-white rounded w-full" type="submit">
          {formData.name || formData.email ? "Update" : "Add"} {/* Optional: changes text if editing */}
        </button>
      </form>
    </>
  );
};

export default Form;

