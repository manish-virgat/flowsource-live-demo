import { useApi, configApiRef, fetchApiRef } from "@backstage/core-plugin-api";
import { useState, useEffect, react } from "react";

const DotNetApiPages = ()=>{
    const config = useApi(configApiRef);
    // const backendBaseUrl = config.getString('backend.baseUrl') + '/api/flowsource-backend/helloWorld';
    const backendBaseUrl = 'http://localhost:5251/helloWorld';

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

export default DotNetApiPages;