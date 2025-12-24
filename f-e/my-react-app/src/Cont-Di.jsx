// import React, { useEffect, useState } from "react";

// export default function Fetchapp() {
//   const [contacts, setContacts] = useState([]);
//   const [search, setSearch] = useState("");
//   const [success, setSuccess] = useState(false);
//   const [editId, setEditId] = useState(null);


//   const [form, setForm] = useState({
//     name: "",
//     email: "",
//     phone: "",
//     address: "",
//     image: "",
//     company: "",
//     notes: "",
//   });

//   const API_URL = "http://localhost:5000/api/contacts";

//   const getContacts = async () => {
//     const res = await fetch(API_URL);
//     const data = await res.json();
//     setContacts(data);
//   };

//   useEffect(() => {
//     getContacts();
//   }, []);

//   function handleChange(e) {
//     setForm({ ...form, [e.target.name]: e.target.value });
//   }

//   async function addContact() {
//     await fetch(API_URL, {
//       method: "POST",
//       headers: { "Content-Type": "application/json" },
//       body: JSON.stringify(form),
//     });

//     setForm({
//       name: "",
//       email: "",
//       phone: "",
//       address: "",
//       image: "",
//       company: "",
//       notes: "",
//     });

//     setSuccess(true);
//     getContacts();
//     setTimeout(() => setSuccess(false), 2500);
//   }

//   async function deleteContact(id) {
//     await fetch(`${API_URL}/${id}`, { method: "DELETE" });
//     getContacts();
//   }

//   const filteredContacts = contacts.filter(
//     (c) =>
//       c.name.toLowerCase().includes(search.toLowerCase()) ||
//       c.email.toLowerCase().includes(search.toLowerCase())
//   );


//   // update contact function
//   function editContact(contact) {
//   setForm(contact);
//   setEditId(contact._id);
// }

// async function saveContact() {
//   if (editId) {
//     // UPDATE
//     await fetch(`${API_URL}/${editId}`, {
//       method: "PUT",
//       headers: { "Content-Type": "application/json" },
//       body: JSON.stringify(form),
//     });
//   } else {
//     // CREATE
//     await fetch(API_URL, {
//       method: "POST",
//       headers: { "Content-Type": "application/json" },
//       body: JSON.stringify(form),
//     });
//   }

//   setForm({
//     name: "",
//     email: "",
//     phone: "",
//     address: "",
//     company: "",
//     notes: "",
//     image: ""
//   });

//   setEditId(null);
//   getContacts();
// }


//   return (

      
   
//     <div className="min-h-screen bg-gray-50 p-8 space-y-16">
    

      
//       {/* Form Section */}

//     <section id="Form"  className="bg-white p-8 rounded-xl shadow max-w-4xl mx-auto">
//       <h1 className="text-4xl font-extrabold text-black text-center mb-2">
//         Contact Directory
//       </h1>
//       <p className="text-center text-gray-500 mb-8">
//         Manage and find your contacts easily
//       </p>

//      <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
//   <input
//     className="w-full border border-gray-300 rounded-lg px-4 py-3 text-gray-800
//                placeholder-gray-400
//                focus:outline-none focus:ring-0 focus:border-gray-700
//                transition"
//     name="name"
//     value={form.name}
//     onChange={handleChange}
//     placeholder="Full Name"
//   />

//   <input
//     className="w-full border border-gray-300 rounded-lg px-4 py-3 text-gray-800
//                placeholder-gray-400
//                focus:outline-none focus:ring-0 focus:border-gray-700
//                transition"
//     name="email"
//     value={form.email}
//     onChange={handleChange}
//     placeholder="Email Address"
//   />

//   <input
//     className="w-full border border-gray-300 rounded-lg px-4 py-3 text-gray-800
//                placeholder-gray-400
//                focus:outline-none focus:ring-0 focus:border-gray-700
//                transition"
//     name="phone"
//     value={form.phone}
//     onChange={handleChange}
//     placeholder="Phone Number"
//   />

//   <input
//     className="w-full border border-gray-300 rounded-lg px-4 py-3 text-gray-800
//                placeholder-gray-400
//                focus:outline-none focus:ring-0 focus:border-gray-700
//                transition"
//     name="address"
//     value={form.address}
//     onChange={handleChange}
//     placeholder="Address"
//   />

//   <input
//     className="w-full border border-gray-300 rounded-lg px-4 py-3 text-gray-800
//                placeholder-gray-400
//                focus:outline-none focus:ring-0 focus:border-gray-700
//                transition"
//     name="company"
//     value={form.company}
//     onChange={handleChange}
//     placeholder="Company"
//   />

//   <input
//     className="w-full border border-gray-300 rounded-lg px-4 py-3 text-gray-800
//                placeholder-gray-400
//                focus:outline-none focus:ring-0 focus:border-gray-700
//                transition"
//     name="notes"
//     value={form.notes}
//     onChange={handleChange}
//     placeholder="Notes"
//   />

//   {/* Full width on all screens */}
//   <input
//     className="md:col-span-2 w-full border border-gray-300 rounded-lg px-4 py-3 text-gray-800
//                placeholder-gray-400
//                focus:outline-none focus:ring-0 focus:border-gray-700
//                transition"
//     name="image"
//     value={form.image}
//     onChange={handleChange}
//     placeholder="Image URL"
//   />
// </div>

// <button
//   onClick={saveContact}
//   className="mt-4 w-full bg-indigo-600 hover:bg-indigo-700 text-white py-3 rounded-lg transition"
// >
//   {editId ? "Update Contact" : "Add Contact"}
// </button>


//       {success && (
//         <p className="text-green-600 text-center mt-3 font-medium">
//           ✅ Contact added successfully
//         </p>
//       )}

      
//     </section>

     



//     {/* Cards Section */}
//     <section id="Contacts" className="bg-gray-100 p-8 rounded-xl shadow max-w-7xl mx-auto">
//       <div className="text-center mb-8">
//         <h2 className="text-3xl md:text-4xl font-extrabold text-black">
//           All Contacts
//         </h2>
//         <p className="text-gray-500 text-lg md:text-xl mt-2">
//           Browse, search, and manage your saved contacts
//         </p>
//       </div>

//       {/* Search  bar */}
//       <div id="search" className="mt-6">
//         <input
//           className="w-full border border-gray-300 p-3 rounded-lg 
//              focus:outline-none focus:ring-0 focus:border-gray-800"
//           placeholder="Search by name or email..."
//           value={search}
//           onChange={(e) => setSearch(e.target.value)}
//         />
//       </div>

//       <div className=" pt-15  grid gap-6 md:grid-cols-2 lg:grid-cols-3">
//         {filteredContacts.map((c) => (
//           <div key={c._id} className="bg-white rounded-xl shadow p-5 hover:shadow-lg transition">
//             <div className="flex items-center gap-4 mb-4">
//               {c.image ? (
//                 <img
//                   src={c.image}
//                   alt={c.name}
//                   className="w-16 h-16 rounded-full object-cover border-2 border-indigo-500"
//                 />
//               ) : (
//                 <div className="w-16 h-16 rounded-full bg-indigo-500 text-white flex items-center justify-center font-bold text-lg">
//                   {c.name[0]}
//                 </div>
//               )}
//               <div>
//                 <h3 className="text-xl font-semibold text-gray-800">{c.name}</h3>
//                 <p className="text-gray-500">{c.company || "No Company"}</p>
//               </div>
//             </div>

//             <div className="text-sm text-gray-600 space-y-1">
//               <p>📧 {c.email}</p>
//               <p>📞 {c.phone}</p>
//               <p>🏠 {c.address}</p>
//               {c.notes && <p>📝 {c.notes}</p>}
//             </div>

                   
//                    <div className="flex gap-2 mt-4">
//      <button
//     onClick={() => editContact(c)}
//     className="w-full rounded-lg bg-indigo-50 text-indigo-600 font-semibold py-2 hover:bg-indigo-100 transition"
//   >
//     Edit
//   </button>

//   <button
//     onClick={() => deleteContact(c._id)}
//     className="w-full rounded-lg bg-red-50 text-red-500 font-semibold py-2 hover:bg-red-100 transition"
//   >
//     Delete
//   </button>
// </div>

//           </div>
//         ))}
//       </div>
//     </section>
    
//   </div>

  
// );

  
// }




import React, { useEffect, useState } from "react";

export default function Fetchapp() {
  const API_URL = "http://localhost:5000/api/contacts";

  const [contacts, setContacts] = useState([]);
  const [search, setSearch] = useState("");
  const [editId, setEditId] = useState(null);
  const [successMsg, setSuccessMsg] = useState("");

  const [form, setForm] = useState({
    name: "",
    email: "",
    phone: "",
    address: "",
    company: "",
    notes: "",
    image: "",
  });

  /* ================= FETCH CONTACTS ================= */
  const getContacts = async () => {
    const res = await fetch(API_URL);
    const data = await res.json();
    setContacts(data);
  };

  useEffect(() => {
    getContacts();
  }, []);

  /* ================= FORM CHANGE ================= */
  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  /* ================= ADD CONTACT ================= */
  const addContact = async () => {
    await fetch(API_URL, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(form),
    });

    resetForm("Contact added successfully ✅");
  };

  /*  EDIT CONTACT */
  const handleEdit = (contact) => {
    setForm({
      name: contact.name,
      email: contact.email,
      phone: contact.phone,
      address: contact.address,
      company: contact.company || "",
      notes: contact.notes || "",
      image: contact.image || "",
    });
    setEditId(contact._id);
    // window.scrollTo({ top: 0, behavior: "smooth" });
  };

  /* ================= UPDATE CONTACT ================= */
  const updateContact = async () => {
    await fetch(`${API_URL}/${editId}`, {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(form),
    });

    resetForm("Contact updated successfully ✨");
  };

  /* ================= DELETE CONTACT ================= */
  const deleteContact = async (id) => {
    await fetch(`${API_URL}/${id}`, { method: "DELETE" });
    getContacts();
  };

  /* ================= RESET ================= */
  const resetForm = (message) => {
    setForm({
      name: "",
      email: "",
      phone: "",
      address: "",
      company: "",
      notes: "",
      image: "",
    });
    setEditId(null);
    setSuccessMsg(message);
    getContacts();

    setTimeout(() => setSuccessMsg(""), 2500);
  };

  /* ================= SEARCH ================= */
  const filteredContacts = contacts.filter(
    (c) =>
      c.name.toLowerCase().includes(search.toLowerCase()) ||
      c.email.toLowerCase().includes(search.toLowerCase())
  );

  /* ================= UI ================= */
  return (
    <div  id="form"  className="min-h-screen bg-gray-50 p-8">
      {/* Heading */}
      <h1 className="text-4xl font-extrabold text-black text-center mb-2">
        Contact Directory
      </h1>
      <p className="text-center text-gray-500 mb-8">
        Manage and find your contacts easily
      </p>

      {/* FORM SECTION */}
      <div className="max-w-4xl mx-auto bg-white p-6 rounded-xl shadow mb-10">
        <h2 className="text-2xl font-bold text-gray-800 mb-4">
          {editId ? "Edit Contact" : "Add New Contact"}
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {["name", "email", "phone", "address", "company", "notes", "image"].map(
            (field) => (
              <input
                key={field}
                name={field}
                value={form[field]}
                onChange={handleChange}
                placeholder={field.toUpperCase()}
                className="w-full border border-gray-300 p-3 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-600"
              />
            )
          )}
        </div>

        <button
          onClick={editId ? updateContact : addContact}
          className="mt-5 w-full bg-indigo-600 hover:bg-indigo-700 text-white py-3 rounded-lg font-semibold transition"
        >
          {editId ? "Update Contact" : "Add Contact"}
        </button>

        {successMsg && (
          <p className="text-green-600 text-center mt-3 font-medium">
            {successMsg}
          </p>
        )}
      </div>

      {/* SEARCH */}
      <div className="max-w-4xl mx-auto mb-6">
        <input
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          placeholder="Search by name or email..."
          className="w-full border border-gray-300 p-3 rounded-lg 
//              focus:outline-none focus:ring-0 focus:border-gray-800"
        />
      </div>

      {/* CONTACTS */}
      <div  id="cards"  className="text-center mb-8">
        <h2 className="text-3xl font-extrabold text-black">All Contacts</h2>
        <p className="text-gray-500 mt-2">
          Browse, search, and manage your saved contacts
        </p>
      </div>

      <div className="grid gap-6 max-w-6xl mx-auto md:grid-cols-2 lg:grid-cols-3">
        {filteredContacts.map((c) => (
          <div
            key={c._id}
            className="bg-white rounded-xl shadow p-5 hover:shadow-lg transition"
          >
            <div className="flex items-center gap-4 mb-4">
              {c.image ? (
                <img
                  src={c.image}
                  alt={c.name}
                  className="w-16 h-16 rounded-full object-cover border-2 border-indigo-500"
                />
              ) : (
                <div className="w-16 h-16 rounded-full bg-indigo-500 text-white flex items-center justify-center font-bold text-lg">
                  {c.name[0]}
                </div>
              )}
              <div>
                <h3 className="text-lg font-semibold text-gray-800">
                  {c.name}
                </h3>
                <p className="text-gray-500">{c.company || "—"}</p>
              </div>
            </div>

            <div className="text-sm text-gray-600 space-y-1">
              <p>📧 {c.email}</p>
              <p>📞 {c.phone}</p>
              <p>🏠 {c.address}</p>
              {c.notes && <p>📝 {c.notes}</p>}
            </div>

            <div className="flex gap-2 mt-4">
              <button
                onClick={() => handleEdit(c)}
                className="flex-1 bg-indigo-50 text-indigo-600 py-2 rounded-lg font-medium hover:bg-indigo-100"
              >
                <a href="#form"> Edit </a>
              </button>
              <button
                onClick={() => deleteContact(c._id)}
                className="flex-1 bg-red-50 text-red-500 py-2 rounded-lg font-medium hover:bg-red-100"
              >
                Delete
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}


























