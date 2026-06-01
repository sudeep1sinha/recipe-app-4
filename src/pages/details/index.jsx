import { useContext, useEffect } from "react";
import { useParams } from "react-router-dom";
import { GlobalContext } from "../../context";
import conf from "../../config/config";

const recipe_url = conf.recipe_url;

export default function Details() {
  const params = useParams();
  const { recipeDetails, setRecipeDetails, handleAddToFavorite  , favoriteList} =
    useContext(GlobalContext);

  console.log(params);

  useEffect(() => {
    async function gotRecipeDetails() {
      const response = await fetch(
        `${recipe_url}/${params.id}`,
      );
      const data = await response.json();

      console.log(data);
      if (data?.data) {
        setRecipeDetails(data?.data);
      }
    }
    gotRecipeDetails();
  }, []);

  return (
    <div className="container mx-auto py-10 grid grid-cols-1 lg:grid-cols-2 gap-10">
      <div className="row-start-2 lg:row-start-auto">
        <div className="h-96 overflow-hidden rounded-xl group">
          <img
            src={recipeDetails?.recipe?.image_url}
            className="w-full h-full object-cover block group-hover:scale-105 duration-300"
          />
        </div>
      </div>
      <div className="flex flex-col gap-3">
        <span className="text-sm text-cyan-700 font-medium">
          {recipeDetails?.recipe?.publisher}
        </span>
        <h3 className="font-bold text-2xl truncate text-black">
          {recipeDetails?.recipe?.title}
        </h3>
        <div>
          <button
            onClick={() => handleAddToFavorite(recipeDetails?.recipe)}
            className=" cursor-pointer p-3 px-8 rounded-lg text-sm uppercase font-medium tracking-wider mt-3 inline-block shadow-md bg-black text-white transition-all duration-200 hover:bg-gray-800 hover:shadow-lg active:scale-95"
          >
            {favoriteList && favoriteList.length > 0 && favoriteList.findIndex(
                    (item) => item.id === recipeDetails?.recipe?.id

                ) !== -1
                ? "remove from favorites"
                : "add to favorites"
            }
          </button>
        </div>
        <div>
          <span className="text-2xl font-semibold text-black">Ingredients</span>
          <ul className="flex flex-col gap-3">
            {recipeDetails?.recipe?.ingredients.map((ingredient) => (
              <li>
                <span className="text-2xl font-semibold text-black">
                  {ingredient.quantity} {ingredient.unit}
                </span>
                <span className="text-2xl font-semibold text-black">
                  {ingredient.description}
                </span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  );
}
