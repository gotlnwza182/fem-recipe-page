const Ingredients = ({ ingredients }: { ingredients: string[] }) => {
  //   console.log(ingredients);
  return (
    <div className="border-stone-150 border-b py-8">
      <h2 className="text-present-2 text-brown-800 mb-6">Ingredients</h2>
      <ol className="text-present-4 list-inside list-disc pl-1.5 text-stone-600">
        {ingredients.map((ingredient, index) => (
          <li key={index} className="before:*:text-present-4-bold mb-2">
            {ingredient}
          </li>
        ))}
      </ol>
    </div>
  );
};
export default Ingredients;
