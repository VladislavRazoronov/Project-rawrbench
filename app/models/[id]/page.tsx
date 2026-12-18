'use client'

import { notFound, useParams } from 'next/navigation';
import { Canvas } from '@react-three/fiber';
import { useLoader } from '@react-three/fiber';
import { createContext, Suspense, useContext, useEffect, useRef } from 'react';
import { getModel, Model } from '@/app/lib/models';
import React, { useState } from 'react';
import { GLTFLoader } from 'three/examples/jsm/loaders/GLTFLoader.js';
import { Group } from 'three';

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
            position={[position.x, position.y, 0]}
            scale={1}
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


export function ModelDetailPage() {
  const [model,setModel] = useState<Model | null>(null)
  let retries =20;
  const params = useParams()
  useEffect(() => {
    async function fetchModel() {
      if(params.id === undefined) return;
      const mdl = await getModel(params.id.toString());
      
      setModel(mdl)
    }
    fetchModel()
  }, [params.id])

  if (!model && retries >0) {
    retries -=1;
    return<Suspense><div><p>loading...</p></div></Suspense>;
  }else if(!model){
    return notFound();
  }

  return (
    <div className="model-detail bg-zinc-50 dark:bg-red">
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
    <button type="button">Add to Cart</button>
    </div>
    </div>
  );
}

export default function ModelDetailWrapper(){
    return(
        <main>
            <Suspense fallback={<span>Loading model</span>}>
                <ModelDetailPage/>
            </Suspense>
        </main>
    );
}