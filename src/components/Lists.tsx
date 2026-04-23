// const fruits = ["Olma", "Anor", "Banan", "Gilos", "Shaftoli"];

// function FruitsList() {
//     return (
//         <ul>
//             {fruits.map((fruit, index) => <li key={index}>{fruit}</li>)}
//         </ul>
//     )
// }
// export default FruitsList;


// const users = [
//     { id: 1, name: "Asadbek", age: 15 },
//     { id: 2, name: "Samadbek", age: 15 },
//     { id: 3, name: "Abdusharif", age: 15 },
//     { id: 4, name: "Shoxruxbek", age: 14 },
// ];

// function UsersList() {
//     const kattalar=users.filter(user=>user.age>=15);
//     return (
//         <ul>
//             {users.map((user) => <li key={user.id}>{user.name}</li>)}
//         </ul>
//     )
// }

// export default UsersList;

import { useState } from "react";

function FruitsList() {
    const [items, setItems] = useState(["Do'vcha", "Tut"]);
    const [Value, SetValue] = useState("");
    const [Tozalash,SetTozalash]=useState("");
    const AddItems = () => {
        setItems([...items, Value]);
        const Clear=()=>{
            SetItems([]);
        }
        return (
            <div>
                <input type="text" name="" id="name" onChange={(e) => SetValue(e.target.value)} />
                <button onClick={AddItems}>Qo'shish</button>
                <button onClick={Clear}>Tozalash</button>
                <ul>
                    {items.map((item, index) => <li key={index}>{item}
                    </li>)}
                </ul>
            </div>
        )
    }
}
export default FruitsList;