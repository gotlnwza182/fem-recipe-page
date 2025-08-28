import RecipeTime from "./RecipeTime";
import { menus } from "../utils/menus";
import Ingredients from "./Ingredients";
import Instructions from "./Instructions";
import Nutrition from "./Nutrition";

const Card = () => {
  const {
    name,
    desciption,
    preparationTime,
    instructions,
    ingredients,
    nutrition,
  } = menus[0];
  const { total, preparation, cooking } = preparationTime;
  return (
    <div className="w-[23.5rem] bg-white p-10 md:w-[38.5rem] md:rounded-3xl xl:w-[46rem]">
      <img
        src="/image-omelette.jpeg"
        alt="foods-img"
        className="mb-10 rounded-xl"
      />
      <div>
        <h1 className="text-present-1 mb-6">{name} Recipe</h1>
        <p className="text-present-4">{desciption}</p>
        <RecipeTime total={total} prep={preparation} cooking={cooking} />
        <Ingredients ingredients={ingredients} />
        <Instructions instructions={instructions} />
        <Nutrition nutrition={nutrition} />
      </div>
    </div>
  );
};
export default Card;
