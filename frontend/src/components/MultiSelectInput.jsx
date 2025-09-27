import React, { useEffect, useState } from "react";
import axios from "axios";

const Pill = ({ user, onClick }) => {
  return (
    <div
      className="bg-gray-200 px-2 py-1 rounded-full cursor-pointer min-w-fit w-fit"
      onClick={onClick}
    >
      {user.firstName} {user.lastName}
    </div>
  );
};

const MultiSelectInput = () => {
  const [searchTerm, setSearchTerm] = useState("");
  const [suggestions, setSuggestions] = useState([]);
  const [selectedUsers, setSelectedUsers] = useState([]);
  const [selectedUserSet, setSelectedUserSet] = useState(new Set());

  const handleSelectedUser = (newUser) => {
    setSelectedUsers((prev) => [...prev, newUser]);
    setSelectedUserSet((prev) => new Set([...prev, newUser.email]));
    setSearchTerm("");
    setSuggestions([]);
  };

  const handleRemoveUser = (user) => {
    setSelectedUsers((prev) =>
      prev.filter((prevUser) => prevUser.email !== user.email)
    );
    const updatedSet = new Set(selectedUserSet);
    updatedSet.delete(user.email);
    setSelectedUserSet(updatedSet);
  };

  useEffect(() => {
    const fetchUsers = async (controller) => {
      const response = await axios.get(
        `https://dummyjson.com/users/search?q=${searchTerm}`,
        {
          signal: controller.signal,
        }
      );
      const users = response.data.users;
      setSuggestions(users);
    };

    const controller = new AbortController();
    fetchUsers(controller);
    return () => {
      controller.abort();
    };
  }, [searchTerm]);

  return (
    <>
      <div className="m-4">
        <form
          onSubmit={(e) => {
            e.preventDefault();
            console.log("Submitted username:", searchTerm);
          }}
          className="flex flex-col gap-4"
        >
          <div className="flex w-1/2 flex-wrap gap-2 border rounded p-2">
            {selectedUsers?.map((user) => (
              <Pill
                key={user.email}
                user={user}
                onClick={() => handleRemoveUser(user)}
              />
            ))}

            <input
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="flex-1 min-w-[120px] px-2 focus:outline-none border-none"
              placeholder="enter username"
              id="username"
            />
          </div>
        </form>
        <ul className="flex flex-col gap-2 mt-6 max-h-60 overflow-y-scroll w-80">
          {suggestions?.map((user) => {
            // console.log("key", user?.email);
            return !selectedUserSet.has(user?.email) ? (
              <li
                className="border border-transparent w-50 content-center px-2 bg-blue-400 rounded hover:cursor-pointer hover:bg-blue-600 hover:text-white"
                key={user?.email}
                onClick={() => handleSelectedUser(user)}
              >
                <span>
                  {user?.firstName} {user?.lastName}
                </span>
              </li>
            ) : (
              <></>
            );
          })}
        </ul>
      </div>
    </>
  );
};

export default MultiSelectInput;
