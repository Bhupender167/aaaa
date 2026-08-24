import { useContext, useEffect } from "react"
import apiClient from "../services/api-client"
import { SearchResultContext } from "../context/searchResultContext"



const useMultiSearch = (input: string)=> {

    const {setSearchData} = useContext(SearchResultContext)


    const fetchSearch = async ()=>{
        // Skip API call for empty or very short input
        if (!input || input.trim().length < 2) {
            setSearchData(null)
            return
        }

        try {
            const res = await apiClient.get("/search/multi",{
                params:{
                    query:input,
                }
            })
            setSearchData(res.data.results)
        } catch (error) {
            console.error("Search failed", error)
            setSearchData(null)
        }
    }
    useEffect(()=>{
        fetchSearch()
    },[input])
}

export default useMultiSearch