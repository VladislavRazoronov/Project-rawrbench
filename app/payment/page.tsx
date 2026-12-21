'use client'
import { useCartStore } from "../context/cartContext";

export default function Payment() {
  const items = useCartStore(state=>state.items);
  const totalPrice = useCartStore(state=>state.getTotalPrice)();
  if(!items.length)
  return(
        <main className="bg-zinc-50 dark:bg-blue">
            <div>
              <h3>Your cart is empty, nothing to purchase</h3>
            </div>
        </main>
    );
  else{
    return( 
        <main className="bg-zinc-50 dark:bg-blue">
            <div>
                <h2>Total price: {totalPrice}UAH</h2>
                <form>
                    <p>Please enter your info so we can process purchase</p>
                    <div className="form-group">
                        <label htmlFor="name">Name</label>
                        <input className="form-control" id="name" name="name" type="text" required />
                    </div>
                    <div className="form-group">
                        <label htmlFor="email">Email</label>
                        <input className="form-control" id="email" name="email" type="text" required />
                    </div>
                    <p>Payment method:</p>
                    <div className="form-check">
                        <input className="form-check-input" id="method1" name="method" type="radio"/>
                        <label htmlFor="method1" className="form-check-label">Credit Card</label><br/>
                        <input className="form-check-input" id="method2" name="method" type="radio"/>
                        <label htmlFor="method2" className="form-check-label">PayPal</label>
                    </div>
                    <input id="submit" type="submit" className="btn btnPrimary" value="Confirm purchase"/>
                </form>
            </div>
        </main>
    )
    }
}