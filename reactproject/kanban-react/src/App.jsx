import { useState } from "react";
import "./app.css";
import { ItemList } from "./components/ItemList";

function App() {
  const [items, setItems] = useState(["item1", "item2"]);
  const add = () => setItems([...items, `item${items.length + 1}`]);
  return  (
    <div>
     <ItemList items={items}></ItemList>
     <button onClick={add}>More!</button>
    </div>
  );
}

export default App;














// import { useState } from 'react'
// import './styles.css'

// export default function App() {

// const [items, setItems] = useState([1,2]);
// const add = () => {
//     setItems([...items, items.length + 1]);
// };
// const remove = () => {
//   if (items.length > 0) {
//     setItems(items.slice(0, -1));
//   }
// };


//   return (
//     <div class = "fit">
//       <h1>Hello!</h1>
//       <p>How are you?</p>

//       <ul>
//         {items.map((num) => (
//           <li key={num}>{num}</li>
//         ))}
//       </ul>

//         <button onClick={add}>Add</button>
//         <button onClick={remove}>Remove</button>

      
//     </div>

    // 
      // <div>
      //   <div class="fit">
      //       <h1 >My Grocery List</h1>
      //       <ul id="list">
      //         {list.map((num) => (
      //           <li key={num}>{num}</li>
      //         ))}
      //           <li>Soup</li>
      //           <li>Chiken</li>
      //           <li>Eggs</li>
      //       </ul>
      //       <div class="btn">  
                
      //       </div>
      //       <button onclick="remove()">Remove</button>
      //       <button onclick="add()">Add</button>
            
      //   </div>
      // </div>

//    );
//}
