import { create } from "zustand";
import { Model } from "../lib/models";
import { persist } from "zustand/middleware";

type CartStore = {
  items: Model[];
  addItem: (model: Model) => void;
  removeItem: (modelId: string) => void;
  clearCart: () => void;
  getTotalPrice: () => number;
};

export const useCartStore = create<CartStore>()(
  persist(
    (set, get) => ({
      items : [],
      addItem: (model:Model)=>{
        const items = get().items;
        const foundModel = items.find(m=>m.id === model.id);
        if(!foundModel) set(state=>({items:[...items,{...model}]}));
      },
      removeItem:(modelId:string)=>{
        set(state=>({items:state.items.filter(m=>m.id !== modelId)}));
      },
      clearCart: ()=>{
        set(state=>({items:[]}));
      },
      getTotalPrice:()=>{
        const items = get().items;
        let totalPrice = 0;
        for(let i=0;i<items.length;i++){
          totalPrice += items[i].price;
        }
        return totalPrice;
      }
    }),
    {
      name: 'cart-storage',
    }
  )
);