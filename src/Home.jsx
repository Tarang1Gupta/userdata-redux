import React from "react";
import { useDispatch, useSelector } from "react-redux";
import { Link, NavLink } from "react-router-dom";
import { removeUser } from "./redux/userSlice";

const Home = () => {
  const users = useSelector((state) => state.users);
  console.log(users);
  const dispatch = useDispatch();

  const handleDelete = (id) => {
    console.log(id)
    dispatch(removeUser(id))
  }

  return (
    <div className="max-w-6xl mx-auto p-6">
      {/* Header */}
      <div className="flex items-center justify-between mb-6">
        <h1 className="text-2xl font-bold text-gray-800">User Data</h1>
        <Link to={'/create'} className="bg-blue-600 text-white px-5 py-2 rounded-md hover:bg-blue-700 transition">
          Create +
        </Link>
      </div>

      {/* Table */}
      <div className="overflow-x-auto shadow rounded-lg">
        <table className="min-w-full bg-white border border-gray-200 text-center">
          <thead className="bg-gray-500">
            <tr>
              <th className="px-4 py-3 text-sm font-bold text-white  border">
                ID
              </th>
              <th className="px-4 py-3 text-sm font-bold text-white  border">
                Name
              </th>
              <th className="px-4 py-3 text-sm font-bold text-white  border">
                Email
              </th>
              <th className="px-4 py-3 text-sm font-bold text-white  border">
                Password
              </th>
              <th className="px-4 py-3 text-sm font-bold text-white  border">
                Action
              </th>

            </tr>
          </thead>

          <tbody>
            {users.map((data, index) => (
              <tr key={index} className="hover:bg-gray-50 transition">
                <td className="px-4 py-2 border text-sm text-gray-700">
                  {data.id}
                </td>
                <td className="px-4 py-2 border text-sm text-gray-700">
                  {data.name}
                </td>
                <td className="px-4 py-2 border text-sm text-gray-700">
                  {data.email}
                </td>
                <td className="px-4 py-2 border text-sm text-gray-700">
                  {data.password}
                </td>
                <td className="px-4 py-2 border text-sm">
                  <div className="gap-3 text-center">
                    <NavLink
                      to={`/create/${data.id}`}
                      className=" bg-blue-600 text-white px-4 py-1.5 rounded-md text-sm font-medium hover:bg-blue-700 transition shadow-sm cursor-pointer mr-4"
                    >
                      Edit
                    </NavLink>

                    <NavLink
                      to={`/view/${data.id}`}
                      className=" bg-green-700 text-white px-4 py-1.5 rounded-md text-sm font-medium hover:bg-green-800 transition shadow-sm cursor-pointer mr-4"
                    >
                      View
                    </NavLink>


                    <button
                      className=" bg-red-600 text-white px-4 py-1.5 rounded-md text-sm font-medium hover:bg-red-700 transition shadow-sm cursor-pointer" onClick={()=>handleDelete(data.id)}
                    >
                      Delete
                    </button>

                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>

        {users.length === 0 && (
          <p className="text-center py-6 text-gray-500">No users found</p>
        )}
      </div>
    </div>
  );
};

export default Home;
