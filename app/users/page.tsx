import React from 'react'

interface User {
  id: number;
  name: string;
//   username: string;
//   email: string;
}

const UsersPage = async () => {
    const res = await fetch('https://jsonplaceholder.typicode.com/users', {cache: 'no-store'});  //, {cache: 'no-store'} {next: { revalidate: 10 }}
    const users: User[] = await res.json();
    console.log(users); 

  return (
    <div>
        <h1>Users Page</h1>
        <p> {new Date().toLocaleTimeString()}</p>
        <ul>
            {users.map(user => 
                <li key={user.id}>{user.name}</li>
            )}
        </ul>
    </div>
  )
}

export default UsersPage;
