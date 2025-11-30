import { useEffect, useState } from "react";
import "./App.css";
import axios from "axios";
import { URI } from "./URI";

type userType = {
  id:string
  username: string;
  age: number;

};
const usernames = [
  "Oliver",
  "Jake",
  "Noah",
  "James",
  "Jack",
  "Connor",
  "Liam",
  "John",
  "Harry",
  "Mason",
  "Robert",
  "Charles",
  "William",
  "Damian",
  "Daniel",
  "Thomas",
];
function App() {
  const [users, setUsers] = useState<userType[]>([]);
  useEffect(() => {
    async function fetchUser() {
      const fetched: { data: { users: userType[] } } = await axios.get(
        `${URI}/users`
      );
      console.log(fetched);
      setUsers(fetched.data.users);
    }
    fetchUser();
  }, []);
  async function insertUser() {
    const username = usernames[Math.floor(Math.random() * usernames.length)]
    const newUser: { data: { user: userType } } = await axios.post(
      `${URI}/user`,
      {
        username,
        age: Math.floor(Math.random() * 10 + 20),
      }
    );

    setUsers((users) => [...users, newUser.data.user]);
  }

  async function deleteUser() {
    if (!users.length) return
    const id = users[users.length-1].id
    await axios.delete(`${URI}/user`, {
      data:{
        id
      }
    })
    const usersNow = users.filter((user)=>user.id!=id)
    setUsers(usersNow)
  }
  return (
    <div>
      <p>Containerized Mern App</p>
      <p>Total users present:</p>
      {users.map((user) => {
        return (
          <div id={user.id}>
            <p>username: {user.username.toString()}</p>
            <p>age: {user.age}</p>
          </div>
        );
      })}
      
      <button onClick={insertUser}>Insert User</button>
      <div style={{width:10, height:10}}></div>
      <button onClick={deleteUser}>Delete User</button>
    </div>
  );
}

export default App;
