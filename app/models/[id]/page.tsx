import { Suspense } from "react";
import { ModelDetailPage } from "./clientPage";
import { getAllModels } from "@/app/lib/models";


export default async function ModelDetailWrapper(){
    const models = getAllModels();
    return(
        <main>
            <Suspense fallback={<span>Loading page</span>}>
                <ModelDetailPage models={models} />
            </Suspense>
        </main>
    );
}