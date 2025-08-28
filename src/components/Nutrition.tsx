const Nutrition = ({
  nutrition,
}: {
  nutrition: { calories: number; carbs: number; protein: number; fat: number };
}) => {
  //   console.log(nutrition);

  return (
    <div className="pt-8">
      <h2 className="text-present-2 text-brown-800">Nutrition</h2>
      <p className="text-present-4 py-6">
        The table below shows nutritional values per serving without the
        additional fillings.
      </p>
      <div className="text-present-4 grid grid-cols-2 text-stone-600">
        <p className="border-stone-150 border-b py-3 pl-8">Calories</p>
        <p className="border-stone-150 text-brown-800 text-present-4-bold border-b py-3">
          {nutrition.calories} kcal
        </p>
        <p className="border-stone-150 border-b py-3 pl-8">Carbs</p>
        <p className="border-stone-150 text-brown-800 text-present-4-bold border-b py-3">
          {nutrition.carbs} g
        </p>
        <p className="border-stone-150 border-b py-3 pl-8">Protein</p>
        <p className="border-stone-150 text-brown-800 text-present-4-bold border-b py-3">
          {nutrition.protein} g
        </p>
        <p className="pt-3 pl-8">Fat</p>
        <p className="text-brown-800 text-present-4-bold pt-3">
          {nutrition.fat} g
        </p>
      </div>
    </div>
  );
};
export default Nutrition;
