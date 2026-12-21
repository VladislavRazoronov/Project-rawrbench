'use client'
import Image from "next/image";
import { useCartStore } from "../context/cartContext";
import { redirect } from "next/navigation";


export default function Cart() {
  const items = useCartStore(state=>state.items);
  const removeItem = useCartStore(state=>state.removeItem);
  const totalPrice = useCartStore(state=>state.getTotalPrice)();
  if(!items.length)
  return(
        <main className="bg-zinc-50 dark:bg-blue">
            <div>
              <h3>Your cart is empty</h3>
            </div>
        </main>
    );
  else{
    return(
      <main className="bg-zinc-50 dark:bg-blue">
        <div className="grid">
        {items.map((model) => (
          <div key={model.id} className="productItem flex">
            <Image
              src={model.imageUrl}
              alt={model.name}
              width={120}   
              height={100}  
              className="model-image"
            />
          <a href={'/models/' + model.id} className="model-card">
            <h2>{model.name}</h2>
          </a>
            <p>{model.price.toFixed(2)}UAH</p>
            <button className="removeBtn" onClick={()=>{removeItem(model.id)}}>-</button>
          </div>
        ))}
        </div>
        <div>
          <h3>Total price: {totalPrice}UAH</h3>
          <button onClick={()=>{redirect("/payment")}}>Confirm purchase</button>
        </div>
      </main>
    )
  }

}