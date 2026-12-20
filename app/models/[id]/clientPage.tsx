'use client'

import { notFound, useParams } from 'next/navigation';
import { Canvas } from '@react-three/fiber';
import { useLoader } from '@react-three/fiber';
import { createContext, Suspense, use, useContext, useEffect, useRef } from 'react';
import { getModel, Model } from '@/app/lib/models';
import React, { useState } from 'react';
import { GLTFLoader } from 'three/examples/jsm/loaders/GLTFLoader.js';
import { Group } from 'three';
import { useCartStore } from "@/app/context/cartContext";

const DraggableModel = ({ model }: {model : Model}) => {
    const [position, setPosition] = useState({ x: 0, y: 0 });
    const [isDragging, setIsDragging] = useState(false);
    const ref = useRef<Group>(null);

    const handlePointerDown = (event:React.PointerEvent) => {
        setIsDragging(true);
        event.currentTarget.setPointerCapture(event.pointerId);
    };

    const handlePointerMove = (event:React.DragEvent) => {
        if (isDragging) {
            if(ref.current){
                ref.current.rotation.x=ref.current.rotation.x+event.movementY/100;
                ref.current.rotation.y=ref.current.rotation.y+event.movementX/100;
            }
        }
    };

    const handlePointerUp = () => {
        setIsDragging(false);
    };
    const gltf = useLoader(GLTFLoader, "/models/"+model.id+".gltf");
    return (
        <primitive
            object={gltf.scene}
            onPointerDown={handlePointerDown}
            onPointerMove={handlePointerMove}
            onPointerUp={handlePointerUp}
            ref={ref}
            position={[position.x, -2, 0]}
            scale={2}
        />
    );
};

const ModelContext = createContext<Promise<Model> | null>(null);

export function ModelProvider({children,modelPromise}:
    {children : React.ReactNode; modelPromise:Promise<Model>}){
        return (
            <ModelContext.Provider value={modelPromise}>{children}</ModelContext.Provider>
        )
    }

export function useModelContext(){
    const context = useContext(ModelContext);
    if(!context){
        throw new Error("useModelContext must be used within a ModelProvider")
    }
    return context;
}


export function ModelDetailPage({models,}:{models:Promise<Model[]>}) {
  const allModels = use(models)
  const [model,setModel] = useState<Model | null |undefined>(null)
  const params = useParams()
  const addItem = useCartStore(state=>state.addItem)
  useEffect(() => {
    async function fetchModel() {
      if(params.id === undefined) return;
      const mdl = allModels.find((model) => model.id === params.id);
      setModel(mdl)
    }
    fetchModel()
  }, [allModels,params.id])

  if (model === null) {
    return<Suspense><div><p>Model is still loading...</p></div></Suspense>;
  }else if(model === undefined){
    return notFound();
  }

  return (
    <div className="model-detail bg-zinc-50 dark:bg-blue">
    <div className="model-viewer">
        <h2>{model.name}</h2>
        <Canvas>
            <ambientLight intensity={0.5} />
            <pointLight position={[10, 10, 10]} intensity={1} />
            <Suspense >
                <DraggableModel model={model}/>
            </Suspense>
        </Canvas>
    </div>
    <div>
    <p className="price">{model.price.toFixed(2)}UAH</p>
    <p>{model.description}</p>
    <button type="button" onClick={()=>{addItem(model)}}>Add to Cart</button>
    </div>
    </div>
  );
}