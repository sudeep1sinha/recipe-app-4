import { createContext, useState } from "react";
import { useNavigate } from "react-router-dom";
import { config } from "zod/v4/core";
import conf from "../config/config";

export const GlobalContext = createContext(null);

const recipe_url = conf.recipe_url;

export default function GlobalState({ children }) {
  const [searchParam, setSearchParam] = useState("");
  const [loading, setLoading] = useState(false);
  const [recipeList, setRecipeList] = useState([]);
  const [recipeDetails, setRecipeDetails] = useState(null);
  const [favoriteList , setFavoriteList] = useState([])

  const navigate = useNavigate()

  async function handleSubmit(event) {
    event.preventDefault();
    try {
      const res = await fetch(
        `${recipe_url}?search=${searchParam}`,
      );
      const data = await res.json();
      if (data?.data?.recipes) {
        setRecipeList(data?.data?.recipes);
        setLoading(false);
        setSearchParam("");
        navigate("/")
      }
      console.log(data);
    } catch (e) {
      setLoading(false);
      setSearchParam("");
      console.log(e);
    }
  }
  function handleAddToFavorite(getCurrentItem){

    console.log(getCurrentItem)
    let cpyFavoriteList = [...favoriteList];
    const index = cpyFavoriteList.findIndex(item => item.id === getCurrentItem.id)

    if(index === -1) {
        cpyFavoriteList.push(getCurrentItem)
    } else {
        cpyFavoriteList.splice(index)
    }
    setFavoriteList(cpyFavoriteList)
  }

  console.log(favoriteList, recipeList);

  return (
    <GlobalContext.Provider
      value={{
        searchParam,
        setSearchParam,
        loading,
        recipeList,
        recipeDetails,
        setRecipeDetails,
        handleSubmit,
        favoriteList ,
         setFavoriteList,
         handleAddToFavorite
      }}
    >
      {children}
    </GlobalContext.Provider>
  );
}
