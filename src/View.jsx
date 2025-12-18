import React, { useEffect, useState } from "react";
import { useSelector } from "react-redux";
import { NavLink, useParams } from "react-router-dom";

const View = () => {
    const { id } = useParams();
    const users = useSelector((state)=>state.users);
    const [userData, setUserData] = useState([]);

    useEffect(()=>{
        const findData = users.find((data)=> String(data.id) === String(id));
        if(findData){
            setUserData(findData)
        }
        console.log(findData)
    },[id, users])
  return (
    <div className="max-w-2xl mx-auto p-6">
      {/* Header */}
     
        <h1 className="text-2xl font-bold text-gray-800">View User Data</h1>
        <div className="overflow-x-auto shadow rounded-lg ">
        <table className="w-full bg-white border border-gray-200 text-left font-bold">
            <tbody>
            <tr>
                <td className="px-4 py-4 border  text-gray-700">
                    Name:  {userData.name}
                </td>
            </tr>
            <tr>
                <td className="px-4 py-4 border  text-gray-700">
                    Email:  {userData.email}
                </td>
            </tr>
            <tr>
                <td className="px-4 py-4 border  text-gray-700">
                    Password:  {userData.password}
                </td>
            </tr>
            <tr>
                <td className="px-4 py-4 border  text-gray-700">
                    <div className="gap-3 text-center">
                    <NavLink
                     to={`/create/${userData.id}`}
                      className=" bg-blue-600 text-white px-6 py-2.5 rounded-md text-sm font-medium hover:bg-blue-700 transition shadow-sm cursor-pointer mr-4"
                    >
                      Edit
                    </NavLink>
                    <NavLink
                        to={"/"}
                        type="reset"
                        className="bg-gray-300 text-gray-800 px-6 py-2 rounded-md font-medium hover:bg-gray-400 transition"
                    >
                        Back
                    </NavLink>
                    </div>
                </td>
            </tr>
            </tbody>
        </table>
        </div>
    </div>
  );
};

export default View;
