import React, { useEffect, useState } from 'react'
import { Card, Button } from "react-bootstrap";
import axios from "axios";
import { useNavigate } from 'react-router-dom'; //is sa aik page complete hona ka bad kisi or page pr move kar gai ga
import toast from "react-hot-toast";
//apni api ko fetch kia ha 
function Users() {
  const [users, setUsers] = useState([]);
  const navigate = useNavigate();
  async function fetchUsers() {
    // const res = await fetch ("http://localhost:8000/api/v1/users");
    //const data = await res.json();
    //console.log(data.users);

    const data = await axios.get(`${import.meta.env.VITE_API_URL}/api/v1/users`);
    console.log(data.data.users); // data aik variable ha or dosra data us ka ander hota ha usa access karta hain 
    setUsers(data.data.users);
  }
  useEffect(() => {
    fetchUsers();
  }, [])
 async  function deleteUser(id){
    const res = await axios.delete(`${import.meta.env.VITE_API_URL}/api/v1/users/${id}`);
    const singleUser = users.filter((mereUser) => mereUser._id !==id);  //filter karna sa ya line add karna sa user delete karna ka bad page reload nhi karna para ga 
    setUsers(singleUser);
    toast.success("user deleted successfully!");

  }
  return (
    <div>
      <div className="users-header flex justify-between my-4 items-center w-[95%] mx-auto">
        <h1 className=''>Users Data</h1>
        <Button variant='secondary' onClick={ ()=> navigate("/create")}>Create</Button>

      </div>
      <div  className="users flex flex-wrap w-[95%] mx-auto gap-2"> {/*  map karna sa database ma jitna user bana hon ga utna cards create ho jain ga  */}
        {
          users.map((mereUser) => {
            return (
              <Card  key={mereUser._id} style={{ width: '18rem' }}>
                <Card.Body>
                  <Card.Title>{mereUser.firstName}</Card.Title>
                  <Card.Text> {mereUser.lastName} </Card.Text>
                  <Card.Text> {mereUser.email} </Card.Text>
                  <div className="flex justify-between">
                    <Button variant="primary" onClick={()=> navigate(`/edit/${mereUser._id}`)}>Edit</Button>
                    <Button variant="danger" onClick={()=>deleteUser(mereUser._id)}>Delete</Button>
                  </div>

                </Card.Body>
              </Card>
            )
          })
        }
      </div>
    </div>
  )
}

export default Users
