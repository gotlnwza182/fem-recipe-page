const RecipeTime = ({
  total,
  prep,
  cooking,
}: {
  total: number;
  prep: number;
  cooking: number;
}) => {
  return (
    <div className="mt-8 rounded-xl bg-rose-50 p-6">
      <h2 className="text-present-3 mb-4 text-rose-800">Preparation time</h2>
      <ul className="text-present-4 list-inside list-disc pl-2 marker:text-rose-800">
        <li className="mb-2">
          <span className="text-present-4-bold">Total:</span> Approximately{" "}
          {total} minutes
        </li>
        <li className="mb-2">
          <span className="text-present-4-bold">Preparation:</span> {prep}{" "}
          minutes
        </li>
        <li className="mb-2">
          <span className="text-present-4-bold">Cooking:</span> {cooking}{" "}
          minutes
        </li>
      </ul>
    </div>
  );
};
export default RecipeTime;
