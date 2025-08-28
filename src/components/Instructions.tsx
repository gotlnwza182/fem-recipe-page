const Instructions = ({ instructions }: { instructions: string[] }) => {
  console.log(instructions[0].split(":"));

  return (
    <div className="border-stone-150 border-b py-8">
      <h2 className="text-present-2 text-brown-800 mb-6">Instructions</h2>
      <ul className="text-present-4 list-outside list-decimal pl-6 text-stone-600">
        {instructions.map((instruction, index) => (
          <li key={index} className="mb-2">
            <span className="text-present-4-bold">
              {instruction.split(":")[0]}:{" "}
            </span>{" "}
            {instruction.split(":")[1]}
          </li>
        ))}
      </ul>
    </div>
  );
};
export default Instructions;
