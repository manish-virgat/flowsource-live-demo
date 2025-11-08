import { useApi, configApiRef, fetchApiRef } from "@backstage/core-plugin-api";
import { useState, useEffect, react } from "react";

const FlowSourceDemoPage = ()=>{
    const config = useApi(configApiRef);
    const backendBaseUrl = config.getString('backend.baseUrl') + '/api/flowsource-backend/hello-manish-virgat';
    // const backendBaseUrl = 'http://localhost:7007/api/flowsource-backend/hello-manish-virgat';

    const[data, setData] = useState(null);

    useEffect(()=>{
        fetch(backendBaseUrl)
        .then(response=>response.json())
        .then(json=>setData(json))
        .catch(error=>console.error(error));
    },[]);

    return(
        <div>
            {data ?<pre>{JSON.stringify(data.message, null, 2)}</pre>: 'Loading...' }
        </div>
    )
}

export default FlowSourceDemoPage;