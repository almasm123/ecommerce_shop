import { useEffect ,useState} from "react";


function useFetch(url){
 let[products, setproducts] = useState([]);
   let[error,seterror]=useState("");
   let[IsLoading,setIsLoading]=useState(true);
 

useEffect(()=>{
    let fetchapi=async()=>{
        try{
            let response=await fetch(url);
            if(response.ok){
                let data=await response.json()
                setproducts(data);
            }
            else{
                throw new Error("data not found")
            }
        }
        catch (error){
            seterror(error.message);

        }
        finally{
            setIsLoading(false);
        }
    };
    fetchapi();

},[]);
 return{products,error,IsLoading}
}
export default useFetch;