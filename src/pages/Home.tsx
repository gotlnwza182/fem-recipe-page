import Card from "../components/Card";

const Home = () => {
  return (
    <div className="flex flex-col items-center justify-center bg-stone-100 md:px-12 md:py-32">
      <Card />
      <p className="md:text-present-4 font-outfit text-sm">
        Challenge by{" "}
        <a
          href="https://www.frontendmentor.io/?ref=challenge"
          target="_blank"
          className="text-blue-600 visited:text-purple-600"
        >
          Frontend Mentor
        </a>
        . Coded by{" "}
        <a
          href="https://github.com/gotlnwza182/fem-recipe-page"
          target="_blank"
          className="text-blue-600 visited:text-purple-600"
        >
          DenpongKhet.
        </a>
      </p>
    </div>
  );
};
export default Home;
