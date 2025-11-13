import logo from './logo.svg';
import './App.css';
import {useState} from 'react';
//react -- declarative
//javascript -- imperative
const allBrands=[
  {id:"1",brandName:"Nike"},
  {id:"2",brandName:"Adidas"},
  {id:"3",brandName:"Puma"},
  {id:"4",brandName:"Reebok"},
  {id:"5",brandName:"Rarerabbit"}
];


 
function App() {
  const [selectedBrand,setSelectedBrand] = useState([]);
  const onClickAdd= (id) =>{
    const selectedItem=allBrands.find(item => item.id === id);
    setSelectedBrand([...selectedBrand,selectedItem]); 
  }
  const onRemoveClick =(id) =>{
    const filterdItems=selectedBrand.filter(item => item.id !== id);
    setSelectedBrand(filterdItems);
  }
  return (
    <>
    <div className="App">
      <div className="back">
        <p className="AddStyle">Add to your cart</p>
        {
          allBrands.map((brand)=> <div>
           <span>{brand.brandName}</span> 
            <button className="style" onClick={ () => onClickAdd (brand.id)}>Add to cart</button>
          </div>)
        }
      </div>
      <div className="Cart" >
        <p>Your Cart</p>
        {
           selectedBrand.map(brand =><p>{brand.brandName} <button  className="Removestyle"onClick={() => onRemoveClick (brand.id)}>Remove</button></p>)
        }
      </div>

      </div>
      </>
    
    
    
);
}

export default App;
