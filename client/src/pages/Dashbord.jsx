
import React, { useEffect, useState } from 'react'
import { toast } from 'react-toastify';
import {useNavigate} from 'react-router-dom'
export default function Dashboard() {
  const [searchTerm, setSearchTerm] = useState('')
  const [users, setUsers] = useState([])
 const [editUser, setEditUser] = useState(null);
const [showAddForm, setShowAddForm] = useState(false);
const navigate=useNavigate()
const [newUser, setNewUser] = useState({
  name: "",
  email: "",
  password: "",
  confirmPassword: "",
  profileImage: null,
});

   useEffect(()=>{
      const fetchUsers=async()=>{
        try {
            const token=localStorage.getItem("adminToken")
            const response=await fetch("http://localhost:5000/api/admin/getUsers",{
                 headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${token}`, 
          }
            })
               if (!response.ok) {
          throw new Error("Failed to fetch users");
        }
        const data = await response.json();
        setUsers(data);
        } catch (error) {
             console.error(error);
        }
      }
      fetchUsers();
   },[])

  const handleAdd = async(e) => {
     e.preventDefault();

  if (newUser.password !== newUser.confirmPassword) {
    toast.error("Passwords do not match!");
    return;
  }
  try {


    const formData = new FormData();
    formData.append("name", newUser.name);
    formData.append("email", newUser.email);
    formData.append("password", newUser.password);
    formData.append("confirmPassword", newUser.confirmPassword); 
    if (newUser.profileImage) {
      formData.append("profileImage", newUser.profileImage);
    }

    console.log(formData)

    const response = await fetch("http://localhost:5000/api/admin/addUser", {
      method: "POST",
    
      body: formData,
    });

    const data = await response.json();

    if (!response.ok) throw new Error(data.message || "Failed to add user");

    toast.success("User added successfully!");
    setUsers((prev) => [...prev, data]);
    setShowAddForm(false);
    setNewUser({
      name: "",
      email: "",
      password: "",
      confirmPassword: "",
      profileImage: null,
    });
  } catch (err) {
    console.error("Add user error:", err);
    toast.error(err.message);
  }
};


  const handleEdit =async (id) => {
       try {
    
    const response = await fetch(`http://localhost:5000/api/admin/getUser/${id}`, {
      headers: {
        "Content-Type": "application/json",
      
      },
    });

    if (!response.ok) throw new Error("Failed to fetch user");

    const userData = await response.json();
    setEditUser(userData); 

  } catch (err) {
    console.error("Error fetching user:", err);
  }
  }

const handleUpdate = async (id) => {
  try {
    const token = localStorage.getItem("adminToken");

    const formData = new FormData();
    formData.append("name", editUser.name);
    formData.append("email", editUser.email);
    if (editUser.profileImageFile) {
      formData.append("profileImage", editUser.profileImageFile);
    }

    const response = await fetch(`http://localhost:5000/api/admin/updateUser/${id}`, {
      method: "PUT",
      headers: {
        Authorization: `Bearer ${token}`,
      },
      body: formData,
    });

    if (!response.ok) throw new Error("Failed to update user");

    const updatedUser = await response.json();
    setUsers(users.map(u => u._id === id ? updatedUser : u));
    setEditUser(null);

  } catch (err) {
    console.error("Update error:", err);
  }
};




  const handleDelete = async(id) => {
   try {
     const response = await fetch(`http://localhost:5000/api/admin/deleteUser/${id}`, {
      method: "DELETE",
    });
        const data = await response.json();
        setUsers((prev) => prev.filter((user) => user._id !== id));
   } catch (err) {
       console.error("Delete error:", err);
   }
  }

  const filteredUsers = users.filter(user =>
    user.name.toLowerCase().includes(searchTerm.toLowerCase())
  )

  const handlinglogout=()=>{
      localStorage.removeItem("adminToken"); 
navigate('/')
  }

  return (
    <div className="min-h-screen bg-gray-50 p-6">
      <div className="max-w-2xl mx-auto">
      <button className="w-20 py-2 bg-red-700 rounded-xl text-amber-100 hover:bg-red-400 transition mb-4 " onClick={handlinglogout}>logout</button>

        <div className="bg-white rounded-lg shadow p-4 mb-6">
          <div className="flex gap-2 mb-3">
            <input
              type="text"
              placeholder="Enter the user name"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="flex-1 px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
           
          </div>
          <button
             onClick={() => setShowAddForm(!showAddForm)}
            className="w-full py-2 bg-green-500 text-white rounded-lg hover:bg-green-600 transition flex items-center justify-center gap-2"
          >
           
             {showAddForm ? "Cancel" : "Add New User"}
          </button>
        </div>

          {showAddForm && (
  <form
    onSubmit={handleAdd}
    className="bg-white p-4 rounded-lg shadow mt-4 flex flex-col gap-2"
  >
    <input
      type="text"
      placeholder="Name"
      value={newUser.name}
      onChange={(e) => setNewUser({ ...newUser, name: e.target.value })}
      className="p-2 border rounded"
      required
    />

    <input
      type="email"
      placeholder="Email"
      value={newUser.email}
      onChange={(e) => setNewUser({ ...newUser, email: e.target.value })}
      className="p-2 border rounded"
      required
    />

    <input
      type="password"
      placeholder="Password"
      value={newUser.password}
      onChange={(e) => setNewUser({ ...newUser, password: e.target.value })}
      className="p-2 border rounded"
      required
    />

    <input
      type="password"
      placeholder="Confirm Password"
      value={newUser.confirmPassword}
      onChange={(e) =>
        setNewUser({ ...newUser, confirmPassword: e.target.value })
      }
      className="p-2 border rounded"
      required
    />

    <input
      type="file"
      accept="image/*"
      onChange={(e) =>
        setNewUser({ ...newUser, profileImage: e.target.files[0] })
      }
      className="p-2 border rounded"
    />

    <button
      type="submit"
      className="px-4 py-2 bg-blue-500 text-white rounded"
    >
      Save User
    </button>
  </form>
)}

{editUser && (
  <form className="bg-white p-4 rounded-lg shadow mt-6">
    <input
      type="text"
      value={editUser.name}
      onChange={(e) => setEditUser({ ...editUser, name: e.target.value })}
      className="mb-2 w-full p-2 border rounded"
    />
    <input
      type="email"
      value={editUser.email || ""}
      onChange={(e) => setEditUser({ ...editUser, email: e.target.value })}
      className="mb-2 w-full p-2 border rounded"
    />

    <input
      type="file"
      onChange={(e) => setEditUser({ ...editUser, profileImageFile: e.target.files[0] })}
      className="mb-2 w-full p-2 border rounded"
    />

    <button
      type="button"
      onClick={() => handleUpdate(editUser._id)}
      className="px-4 py-2 bg-blue-500 text-white rounded"
    >
      Update
    </button>
  </form>
)}


        <div className="space-y-3">
          {filteredUsers.map(user => (
            <div
              key={user.id}
              className="bg-white rounded-lg shadow p-4 flex items-center justify-between"
            >
              <div className="flex items-center gap-4">
                <img
                  src={`http://localhost:5000${user.profileImage}`}
                  alt={user.profileImage}
                  className="w-12 h-12 rounded-full object-cover"
                />
                <p className="text-gray-800 font-medium">{user.name}</p>
              </div>
              <div className="flex gap-2">
                <button
                  onClick={() => handleEdit(user._id)}
                  className="px-4 py-2 bg-yellow-500 text-white rounded-lg hover:bg-yellow-600 transition"
                >
                  Edit
                </button>
                <button
                  onClick={() => handleDelete(user._id)}
                  className="px-4 py-2 bg-red-500 text-white rounded-lg hover:bg-red-600 transition"
                >
                  Delete
                </button>
              </div>
            </div>
          ))}
          
          {filteredUsers.length === 0 && (
            <div className="text-center py-8 text-gray-500">
              No users found
            </div>
          )}
        </div>

      </div>

    </div>
  )
}