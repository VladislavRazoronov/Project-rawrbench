import Image from "next/image";
import { getAllModels } from "@/app/lib/models"

export default async function Home() {
  const models = await getAllModels();
  return (
    <div className="flex flex-col flex-1 items-center justify-center bg-zinc-50 font-sans dark:bg-blue">
      <main className="flex flex-1 w-full max-w-3xl flex-col items-center justify-between py-32 px-16 bg-blue dark:bg-red sm:items-start">
        
        <div className="flex flex-col gap-4 text-base font-medium sm:flex-row">
            <p>
              More stuff
            </p>
        </div>
        <div className="product-grid">
      <h1>Model catalog</h1>
      <div className="grid">
        {models.map((model) => (
          <div key={model.id} className="productItem">
          <a href={'/models/' + model.id} className="model-card">
            <Image
              src={model.imageUrl}
              alt={model.name}
              width={300}   
              height={300}  
              className="model-image"
            />
            <h2>{model.name}</h2>
            <p>{model.price.toFixed(2)}UAH</p>
          </a>
          </div>
        ))}
      </div>
    </div>
      </main>
    </div>
  );
}
