import React, { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { NavLink, useParams } from "react-router-dom";
import { addUser, updateUser } from "./redux/userSlice";
import { useNavigate } from "react-router-dom";

const Create = () => {

  const navigate = useNavigate();

  const {id} = useParams();

  const [formData, setFormData] = useState({
    name:"",
    email:"",
    password:""
  });

  const users = useSelector((state)=>state.users);

  const dispatch = useDispatch();
  const handleChange = (e) => {
    const {name, value} = e.target;
    setFormData((prev)=>({
      ...prev,
      [name]:value
    }))
  }

  useEffect(()=>{
    const findData = users.find((data)=>String(data.id) == String(id));
    if(findData){
      setFormData(findData)
    }
    
  },[id, users])

  const handleSubmit = (e) => {
    e.preventDefault();
    if(id){
      dispatch(updateUser({...formData, id}))
    }else{
      const nextId = users.reduce(
        (max, user) => Math.max(max, Number(user.id)),
        0
      )
      const newUser = {
        id: nextId + 1,
        ...formData
      }
      dispatch(addUser(newUser))
    }
    
    navigate('/')
    // ✅ Reset form
    setFormData({
      name: "",
      email: "",
      password: "",
    });
  }
  return (
    <div className="max-w-4xl mx-auto p-6">
      <div className="bg-white shadow-lg rounded-lg p-6">
        <h1 className="text-2xl font-bold text-gray-800 mb-6">
          { id !== undefined ? "Update User Detail" : "Add New User" }</h1>

        <form className="space-y-5" onSubmit={handleSubmit}>
          {/* Name */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Full Name
            </label>
            <input
              type="text"
              placeholder="Enter full name"
              className="w-full border border-gray-300 rounded-md px-4 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
              name="name"
              value={formData.name}
              onChange={handleChange}
            />
          </div>

          {/* Email */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Email Address
            </label>
            <input
              type="email"
              placeholder="Enter email"
              className="w-full border border-gray-300 rounded-md px-4 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
              name="email"
              value={formData.email}
              onChange={handleChange}
            />
          </div>

          {/* Password */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Password
            </label>
            <input
              type="text"
              placeholder="Enter password"
              className="w-full border border-gray-300 rounded-md px-4 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
              name="password"
              value={formData.password}
              onChange={handleChange}
            />
          </div>

          {/* Buttons */}
          <div className="flex gap-4 pt-4">
            <button
              type="submit"
              className="bg-blue-600 text-white px-6 py-2 rounded-md font-medium hover:bg-blue-700 transition"
            >
              { id !== undefined ? "Update User" : "Save User" }
              
            </button>

            <NavLink
              to={"/"}
              type="reset"
              className="bg-gray-300 text-gray-800 px-6 py-2 rounded-md font-medium hover:bg-gray-400 transition"
            >
              Back
            </NavLink>
          </div>
        </form>
      </div>
    </div>
  );
};

export default Create;
